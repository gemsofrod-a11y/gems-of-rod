package fr.gemsofrod.cad

import android.content.Context
import android.widget.Toast
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.offset
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntRect
import androidx.compose.ui.viewinterop.AndroidView
import androidx.compose.ui.zIndex
import fr.gemsofrod.cad.ui.C
import fr.gemsofrod.cad.ui.EditorModel
import fr.gemsofrod.cad.ui.EditorOverlay
import fr.gemsofrod.cad.ui.EditorScreen
import fr.gemsofrod.cad.ui.ExportScreen
import fr.gemsofrod.cad.ui.PickerScreen
import fr.gemsofrod.cad.ui.ProjectsScreen
import fr.gemsofrod.cad.ui.RenderScreen
import fr.gemsofrod.cad.ui.ReportScreen
import fr.gemsofrod.cad.ui.ViewsScreen
import fr.gemsofrod.cad.ui.addMotif
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.first

/**
 * Écran racine. La WebView du moteur 3D reste dans la composition en permanence (elle porte
 * l'état de la scène) : posée sur la zone 3D de l'atelier, et masquée derrière les autres écrans,
 * qui ont un fond opaque, quand on les ouvre.
 */
@Composable
fun StudioCaoApp(engine: Engine, store: ProjectStore, catalog: Catalog, demo: String?) {
    val ctx = LocalContext.current
    val prefs = remember { ctx.getSharedPreferences("studio-cao", Context.MODE_PRIVATE) }
    var screen by remember { mutableStateOf(demo?.let { demoScreen(it) } ?: "projets") }
    var picker by remember { mutableStateOf<String?>(if (demo == "libre-catalogue") "motif" else null) }
    var editor by remember { mutableStateOf<EditorModel?>(demo?.let { EditorModel(demoProject(it)).also { m -> demoSetup(m, it) } }) }
    var refresh by remember { mutableIntStateOf(0) }
    var viewport by remember { mutableStateOf(IntRect(0, 0, 0, 0)) }
    // Origine de la boîte racine dans la fenêtre : le viewport est mesuré dans le repère de la fenêtre
    // (barre d'état comprise), alors que la WebView est placée à l'intérieur de cette boîte déjà décalée.
    var origin by remember { mutableStateOf(IntOffset(0, 0)) }
    val state by engine.state.collectAsState()
    val ready by engine.ready.collectAsState()
    var report by remember { mutableStateOf<Report?>(null) }
    var views by remember { mutableStateOf<List<OrthoView>?>(null) }
    var render by remember { mutableStateOf<ByteArray?>(null) }
    var ambiance by remember { mutableStateOf("studio") }
    var exportBusy by remember { mutableStateOf(false) }
    var exportMsg by remember { mutableStateOf<String?>(null) }
    var shrink by remember { mutableStateOf(true) }
    var sprue by remember { mutableStateOf(false) }
    var goldPrice by remember { mutableStateOf(prefs.getFloat("gold18", Pricing.metalPerGram.getValue("jaune").toFloat()).toDouble()) }
    var pendingStl by remember { mutableStateOf<ByteArray?>(null) }
    val saveStl = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("model/stl")) { uri ->
        val bytes = pendingStl; pendingStl = null
        if (uri != null && bytes != null) { ctx.contentResolver.openOutputStream(uri)?.use { it.write(bytes) }; toast(ctx, "Fichier STL enregistré") }
    }

    val m = editor
    fun persist() { m?.let { store.save(it.project) } }

    // Reconstruit la bague à chaque modification, changement d'étape, d'outil ou de sélection.
    LaunchedEffect(m?.ring, m?.stage, m?.tool, m?.selectTags, m?.moveTarget, m?.step, ready) {
        val mm = m ?: return@LaunchedEffect
        if (!ready) return@LaunchedEffect
        engine.load(mm.ring, if (screen == "atelier" || screen == "pick") mm.stage else 3, mm.view())
        delay(400); persist()
    }
    LaunchedEffect(engine) { engine.picks.collectLatest { (tag, name) -> editor?.pick(tag, name) } }
    LaunchedEffect(engine) {
        engine.moves.collectLatest { mv ->
            val mm = editor ?: return@collectLatest
            if (mv.final) mm.setTransform(mv.path, mv.off, mv.rot)
        }
    }
    var reportError by remember { mutableStateOf<String?>(null) }
    LaunchedEffect(engine) { engine.errors.collectLatest { toast(ctx, "Moteur 3D : $it"); if (it.startsWith("rapport") || it.startsWith("fusion")) reportError = it; if (it.startsWith("export") || it.startsWith("fusion")) exportBusy = false } }
    LaunchedEffect(engine) { engine.restarts.collectLatest { if (it > 0) toast(ctx, "Moteur 3D relancé") } }
    LaunchedEffect(engine) { engine.reports.collectLatest { report = it } }
    LaunchedEffect(engine) { engine.views.collectLatest { views = it } }
    LaunchedEffect(engine) {
        engine.files.collectLatest { f ->
            val mm = editor
            when (f) {
                is EngineFile.Stl -> { exportBusy = false; exportMsg = "STL prêt : ${f.triangles} triangles · ${fmtFr(f.volume / 1000, 3)} cm³"; pendingStl = f.bytes; if (mm != null) saveStl.launch(Exports.safeName(mm.project, "stl")) }
                is EngineFile.Png -> when (f.purpose) {
                    "vignette" -> if (mm != null) { store.thumb(mm.project).writeBytes(f.bytes); refresh++ }
                    else -> render = f.bytes
                }
            }
        }
    }

    fun leaveEditor() {
        val mm = editor ?: return
        persist(); engine.render(320, 320, "studio", "vignette")
        screen = "projets"; editor = null; refresh++
    }
    fun open(s: String) {
        val mm = editor ?: return
        when (s) {
            "rapport" -> { report = null; reportError = null; engine.load(mm.ring, 3, mm.view()); engine.report() }
            "rendu" -> { render = null; engine.load(mm.ring, 3, org.json.JSONObject().put("tool", "choisir")); engine.render(1080, 1350, ambiance, "rendu") }
            "vues" -> { views = null; engine.load(mm.ring, 3, org.json.JSONObject().put("tool", "choisir")); engine.views() }
            "export" -> exportMsg = null
        }
        screen = s
    }

    // Démonstration : ouvrir directement l'écran demandé une fois le moteur prêt.
    LaunchedEffect(ready) { if (ready && demo != null && demoScreen(demo) in listOf("rapport", "rendu", "vues", "export")) { delay(1500); open(demoScreen(demo)) } }

    BackHandler(enabled = screen != "projets") {
        when { picker != null -> picker = null; screen == "atelier" -> leaveEditor(); else -> screen = "atelier" }
    }

    Box(Modifier.fillMaxSize().background(C.bg).onGloballyPositioned { c -> val p = c.positionInRoot(); origin = IntOffset(p.x.toInt(), p.y.toInt()) }) {
        // ---- moteur 3D, toujours présent ----
        val density = LocalDensity.current
        val inEditor = screen == "atelier" && picker == null && viewport.width > 0
        val web by engine.view.collectAsState()
        key(web) { AndroidView(factory = { (web.parent as? android.view.ViewGroup)?.removeView(web); web },
            modifier = if (inEditor) Modifier.zIndex(1f).offset { IntOffset(viewport.left - origin.x, viewport.top - origin.y) }.size(with(density) { viewport.width.toDp() }, with(density) { viewport.height.toDp() })
            else Modifier.zIndex(0f).fillMaxSize()) }
        if (inEditor && m != null) EditorOverlay(m, state, onCamera = { engine.camera(it) },
            Modifier.zIndex(1.5f).offset { IntOffset(viewport.left - origin.x, viewport.top - origin.y) }.size(with(density) { viewport.width.toDp() }, with(density) { viewport.height.toDp() }))
        Box(Modifier.fillMaxSize().zIndex(if (inEditor) 0.5f else 2f)) {
            when {
                picker == "motif" && m != null -> PickerScreen("motif", catalog, "", onBack = { picker = null }) { id -> addMotif(m, catalog, id); picker = null }
                picker != null && m != null -> {
                    val pk = picker!!; val elem = pk.removePrefix("elemGem:").toIntOrNull()
                    // liste à montrer, valeur actuelle et réglage modifié pour chaque bouton de choix
                    val list = when { elem != null || pk in listOf("gem", "accentGem", "signetGem") -> "gem"; pk in listOf("cut", "signetCut") -> "cut"; pk == "shank" -> "shank"; else -> "setting" }
                    val current = when {
                        elem != null -> m.ring.elements.getOrNull(elem)?.optString("gem", "diamant") ?: "diamant"
                        pk == "signetGem" -> m.ring.at("signet.gem") as? String ?: "onyx"; pk == "signetCut" -> m.ring.at("signet.cut") as? String ?: "cabochon-ovale"
                        pk == "gem" -> m.ring.str("gem", "diamant"); pk == "accentGem" -> m.ring.str("accentGem", "diamant"); pk == "cut" -> m.ring.str("cut", "rond")
                        pk == "shank" -> m.ring.str("shankStyle", "fendu"); else -> m.ring.str("setting", "griffes")
                    }
                    PickerScreen(list, catalog, current, onBack = { picker = null }) { id ->
                        val r0 = m.ring
                        val r = when {
                            elem != null -> r0.withElement(elem, "gem", id)
                            pk == "signetGem" -> { val g = catalog.gem(id); r0.with("signet.gem", id).let { if (g.look != "facet") it.with("signet.cut", g.cut) else it } }
                            pk == "signetCut" -> r0.with("signet.cut", id)
                            else -> {
                                val key = when (pk) { "gem" -> "gem"; "accentGem" -> "accentGem"; "cut" -> "cut"; "shank" -> "shankStyle"; else -> "setting" }
                                var x = r0.with(key, id)
                                if (key == "gem") { val g = catalog.gem(id); if (g.look != "facet" && catalog.cut(x.str("cut", "rond")).style !in listOf("cabochon", "pearl")) x = x.with("cut", g.cut) }   // un cabochon reste un cabochon
                                x
                            }
                        }
                        m.edit(r); picker = null
                    }
                }
                screen == "projets" -> ProjectsScreen(store, refresh,
                    onOpen = { p -> editor = EditorModel(p); screen = "atelier" },
                    onNew = { name, client, ring -> val p = Project(name = name, client = client, ring = ring); store.save(p); editor = EditorModel(p); screen = "atelier" },
                    onDelete = { p -> store.delete(p); refresh++ })
                m == null -> {}
                screen == "atelier" -> EditorScreen(m, catalog, state, onViewport = { viewport = it }, onBack = { leaveEditor() }, onOpen = { open(it) }, onPicker = { picker = it })
                screen == "rapport" -> ReportScreen(m.project, catalog, report, reportError, goldPrice, onGoldPrice = { goldPrice = it; prefs.edit().putFloat("gold18", it.toFloat()).apply() },
                    onBack = { screen = "atelier" }, onCopy = { Exports.copy(ctx, it); toast(ctx, "Récapitulatif copié") })
                screen == "rendu" -> RenderScreen(m.project, catalog, render, ambiance, onAmbiance = { ambiance = it; render = null; engine.render(1080, 1350, it, "rendu") }, onBack = { screen = "atelier" }) {
                    render?.let { val f = Exports.file(ctx, Exports.safeName(m.project, "png")); f.writeBytes(it); Exports.share(ctx, f, "image/png", m.project.name) }
                }
                screen == "vues" -> ViewsScreen(m.project, views, onBack = { screen = "atelier" }) { views?.let { Exports.share(ctx, Exports.sheetPdf(ctx, m.project, catalog, it), "application/pdf", m.project.name) } }
                screen == "export" -> ExportScreen(m.project, exportBusy, exportMsg, shrink, sprue, { shrink = it }, { sprue = it }, onBack = { screen = "atelier" },
                    onStl = { exportBusy = true; engine.load(m.ring, 3, org.json.JSONObject().put("tool", "choisir")); engine.exportStl(shrink, sprue); store.save(m.project.copy(ready = true)); m.project = m.project.copy(ready = true) },
                    onPdf = { open("vues") }, onViews = { open("vues") })
            }
        }
    }
}

private fun toast(ctx: Context, msg: String) = Toast.makeText(ctx, msg, Toast.LENGTH_SHORT).show()
private fun fmtFr(v: Double, d: Int = 2) = String.format(java.util.Locale.FRANCE, "%.${d}f", v)

// ---- Scènes de démonstration (captures d'écran de la CI : adb shell am start … --es demo <nom>) ----
private fun demoScreen(d: String) = when (d) { "projets" -> "projets"; "rapport", "rendu", "vues", "export" -> d; else -> "atelier" }
private fun demoProject(d: String): Project {
    val t = Ring.TEMPLATES.associate { it.first to it.third }
    val ring = when (d) {
        "rendu", "rapport" -> t.getValue("saphir-cathedrale"); "trilogie", "selection" -> t.getValue("trilogie"); "corps" -> t.getValue("corps-fendu")
        // cas signalé par Sébastien : spinelle ovale en serti couronne avec « 4 griffes » demandées
        "couronne", "interactions" -> Ring.default().with("gem", "spinelle-cobalt").with("cut", "ovale").with("center", 8.25).with("setting", "couronne")
            .with("prongs", 4).with("halo", 0).with("pave", false).with("shankStyle", "effile")
        // cas signalé par Sébastien : trilogie au corps effilé courbé en S (cassure sur le flanc)
        "courbure" -> t.getValue("trilogie").with("shankBend", -2.0)
        "chevaliere", "chevaliere-plateau" -> Ring.signet()
        "chevaliere-pierre" -> Ring.signet().with("metal", "rose").with("signet.shape", "coussin").with("signet.face", "pierre").with("signet.gem", "lapis").with("signet.cut", "cabochon-ovale")
        "libre", "libre-catalogue" -> Ring.free()
        // deux éléments ajoutés un par un ; le papillon a été déplacé et tourné aux flèches et aux anneaux
        "libre-motif" -> Ring.free().withElements(listOf(Ring.element("cerisier", 0.0, "Fleur de cerisier"),
            Ring.element("papillon", 0.55, "Papillon").put("off", org.json.JSONArray(listOf(0.3, 0.2, 0.5))).put("rot3", org.json.JSONArray(listOf(0.0, 25.0, 10.0)))))
        "libre-composition" -> Ring.free().with("metal", "rose").with("shankStyle", "droit").with("topW", 2.0).withElements(listOf(
            Ring.element("lotus", 0.0, "Lotus"), Ring.element("ginkgo", 0.55, "Ginkgo").put("rot", -10), Ring.element("ginkgo", -0.55, "Ginkgo 2").put("rot", 190),
            Ring.element("libellule", 1.05, "Libellule").put("rot", 20), Ring.element("quatre-feuilles", -1.05, "Trèfle")))
        else -> Ring.default()
    }
    val name = when { d.startsWith("chevaliere") -> "Chevalière Monogramme"; d.startsWith("libre") -> "Jardin d’or"; else -> "Halo Céleste" }
    return Project(name = name, client = if (d.startsWith("chevaliere")) "M. R." else "Mme L.", ring = ring, stage = when (d) {
        "chaton", "couronne", "interactions", "selection", "chevaliere-plateau" -> 1; "corps", "courbure", "libre", "libre-catalogue", "libre-motif" -> 2; else -> 3 })
}
private fun demoSetup(m: EditorModel, d: String) {
    when (d) {
        "deplacer" -> { m.tool = "deplacer"; m.edit(m.ring.with("head.off", listOf(1.0, 1.2, 0.0))); m.pick("prong:main:1", "Chaton central · griffe 1"); m.widen() }
        "echelle" -> { m.tool = "echelle"; m.edit(m.ring.with("halo", 0).with("pave", false).with("shankStyle", "effile").with("head.top", 1.15).with("head.bottom", 0.7).with("head.prong.2.len", 1.35).with("head.prong.2.r", 0.5)); m.pick("prong:main:2", "Chaton central · griffe 2") }
        "mesurer" -> m.tool = "mesurer"
        // une seule griffe sélectionnée (et plus tout le chaton), avec ses réglages à elle
        "selection" -> m.pick("prong:main:2", "Chaton central · griffe 2")
        "courbure" -> { m.tool = "courber"; m.pick("shank:1", "Corps") }
        "libre-motif" -> { m.pick("elem:2", "Papillon"); m.tool = "deplacer" }
    }
}