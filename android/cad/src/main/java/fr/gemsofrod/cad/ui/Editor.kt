package fr.gemsofrod.cad.ui

import android.graphics.Bitmap
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.automirrored.filled.Redo
import androidx.compose.material.icons.automirrored.filled.Undo
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Draw
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Description
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material3.OutlinedTextField
import kotlinx.coroutines.launch
import androidx.compose.material.icons.filled.FileDownload
import androidx.compose.material.icons.filled.Link
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material.icons.filled.Remove
import androidx.compose.material.icons.filled.Straighten
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material.icons.outlined.Gesture
import androidx.compose.material.icons.outlined.LineWeight
import androidx.compose.material.icons.outlined.NearMe
import androidx.compose.material.icons.outlined.OpenInFull
import androidx.compose.material.icons.outlined.OpenWith
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntRect
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import fr.gemsofrod.cad.Catalog
import fr.gemsofrod.cad.EngineState
import fr.gemsofrod.cad.Project
import fr.gemsofrod.cad.Ring
import fr.gemsofrod.cad.RingSizes
import fr.gemsofrod.cad.Thumbs
import fr.gemsofrod.cad.carats
import org.json.JSONArray
import org.json.JSONObject

val TOOLS = listOf(
    Triple("choisir", "Choisir", Icons.Outlined.NearMe), Triple("deplacer", "Déplacer", Icons.Outlined.OpenWith),
    Triple("echelle", "Échelle", Icons.Outlined.OpenInFull), Triple("epaisseur", "Épaisseur", Icons.Outlined.LineWeight),
    Triple("courber", "Courber", Icons.Outlined.Gesture), Triple("dessin", "Dessiner", Icons.Filled.Draw), Triple("mesurer", "Mesurer", Icons.Filled.Straighten),
)
private val CHATON = listOf("stone:main", "low:main", "top:main", "prong:main", "halo:main", "halostone", "halograin")

/** État de l'atelier : projet ouvert, historique (annuler / rétablir), étape, outil, sélection. */
class EditorModel(start: Project) {
    var project by mutableStateOf(start)
    private val history = mutableStateListOf(start.ring)
    private var index by mutableIntStateOf(0)
    val ring: Ring get() = history[index]
    var stage by mutableIntStateOf(start.stage.coerceIn(1, 3))
    var tool by mutableStateOf("choisir")
    /** Défilement du panneau de réglages, gardé quand on revient d'une liste (pierre, taille…) : on retrouve l'élément réglé. */
    val panelScroll = androidx.compose.foundation.ScrollState(0)
    var panelKey = ""
    var selectTags by mutableStateOf<List<String>>(emptyList())
    var selectName by mutableStateOf("")
    var moveTarget by mutableStateOf<String?>(null)
    var prong by mutableStateOf<Int?>(null)
    /** Élément exactement touché (« prong:main:2 », « top:main », « elem:3 »…), « chaton:main » une fois élargi. */
    var selTag by mutableStateOf("")
    var step by mutableStateOf(0.1)
    /** Outil Mesurer : métal coloré selon son épaisseur (rouge sous le minimum de fonte). */
    var thickness by mutableStateOf(false)
    /** Photo de référence : relue quand elle change (fichier propre au projet). */
    var refVersion by mutableStateOf(0)
    /** Copilote (lot 5) : échanges de la session et requête en cours. */
    val copilotLog = mutableStateListOf<Pair<Boolean, String>>()
    var copilotBusy by mutableStateOf(false)
    /** Mode Dessin sur la bague : rayon du fil tracé au doigt (mm). */
    var penR by mutableStateOf(0.5)
    /** Collier : rang dont les réglages sont affichés (étape 1). */
    var neckRow by mutableIntStateOf(0)
    /** Élément de collier en cours de réglage (cfg.necklace.items), -1 : aucun. */
    var neckItem by mutableIntStateOf(-1)
    /**
     * Pont de chaîne (06/12/2026) : 1 = on attend le premier point touché, 2 = le second ; pontFor = élément qu'on retend
     * (-1 : un nouveau pont). Le point touché vient du moteur (point du rang le plus proche, ou bout d'une chaîne droite).
     */
    var pontPick by mutableIntStateOf(0)
    var pontA by mutableStateOf<org.json.JSONObject?>(null)
    var pontFor by mutableIntStateOf(-1)
    fun startPont(forItem: Int = -1) { pontPick = 1; pontA = null; pontFor = forItem; tool = "choisir" }
    fun cancelPont() { pontPick = 0; pontA = null; pontFor = -1 }
    private fun pontAnchor(a: org.json.JSONObject): org.json.JSONObject? = when {
        a.has("item") -> org.json.JSONObject().put("item", a.getInt("item"))
        a.has("row") -> org.json.JSONObject().put("row", a.getInt("row")).put("s", a.optDouble("s", 0.0))
        else -> null                                     // un point d'un pont ne sert pas d'extrémité
    }
    private fun onPontPoint(anchor: org.json.JSONObject?) {
        val a = anchor?.let { pontAnchor(it) } ?: return
        if (pontPick == 1) { pontA = a; pontPick = 2; return }
        val first = pontA ?: return
        val items = (ring.neckAt("items") as? org.json.JSONArray)?.let { arr -> (0 until arr.length()).map { arr.getJSONObject(it) } } ?: emptyList()
        if (pontFor in items.indices) {
            edit(ring.neckSet("items.$pontFor.a", first).neckSet("items.$pontFor.b", a)); selectNeckItem(pontFor)
        } else {
            val o = org.json.JSONObject().put("type", "pont").put("a", first).put("b", a).put("drop", 10.0).put("chain", "fine").put("beads", 0).put("gem", "perle").put("d", 4.0).put("shape", "ronde")
            edit(ring.neckSet("items", org.json.JSONArray(items + o))); selectNeckItem(items.size)
        }
        cancelPont()
    }
    /** Pièce de collier renvoyée telle quelle par le moteur à la fin d'un geste aux flèches. */
    fun setNeckPiece(target: String, o: org.json.JSONObject) { edit(ring.neckSet(neckPath(target), o)) }

    val canUndo get() = index > 0
    val canRedo get() = index < history.size - 1
    fun edit(r: Ring) { if (r == ring) return; while (history.size > index + 1) history.removeAt(history.size - 1); history.add(r); index = history.size - 1; project = project.copy(ring = r, stage = stage, updatedAt = System.currentTimeMillis()) }
    fun undo() { if (canUndo) { index--; project = project.copy(ring = ring) } }
    fun redo() { if (canRedo) { index++; project = project.copy(ring = ring) } }

    /** Ce que le moteur doit savoir de l'interface (outil, sélection, flèches). */
    fun view(): JSONObject = JSONObject().put("thickness", tool == "mesurer" && thickness).put("penR", penR).put("tool", tool).put("select", JSONArray(selectTags)).put("moveTarget", moveTarget ?: JSONObject.NULL).put("step", step)

    /**
     * Un toucher dans la vue 3D sélectionne exactement l'élément touché : une griffe, le rail haut,
     * le rail bas, la pierre, une branche du corps, une pierre de pavé, un motif… (demande de Sébastien :
     * pas tout le chaton). « Tout le chaton » élargit ensuite la sélection si besoin (widen).
     */
    fun pick(tag: String, name: String, anchor: org.json.JSONObject? = null) {
        if (ring.jewel == "collier") { if (pontPick > 0) onPontPoint(anchor) else pickNecklace(tag, name); return }
        selTag = tag; prong = null
        if (tag.isEmpty()) { selectTags = emptyList(); selectName = ""; moveTarget = null; return }
        selectTags = listOf(tag)
        val side = Regex("side(\\d+)").find(tag)?.groupValues?.get(1)
        selectName = when {
            tag.startsWith("elem:") -> ring.elements.getOrNull(elemIndex)?.optString("label")?.ifBlank { null } ?: name.substringBefore(" ·")
            tag.startsWith("prong:main:") -> "Griffe ${tag.substringAfterLast(':')} du chaton central"
            tag == "stone:main" -> "Pierre centrale"
            side != null && tag.startsWith("stone:") -> "Pierre · " + (ring.sides.getOrNull(side.toInt() - 1)?.optString("label")?.ifBlank { null } ?: "Chaton ${side.toInt() + 1}")
            tag.startsWith("pavestone") -> "Pierre de pavé"
            else -> name.replaceFirstChar { it.uppercase() }
        }
        moveTarget = when {
            tag.startsWith("prong:main:") -> { prong = tag.substringAfterLast(':').toIntOrNull(); "prong$prong" }
            tag.startsWith("prong:side") -> { prong = tag.substringAfterLast(':').toIntOrNull(); "side$side" }   // griffe d'un chaton ajouté : réglée seule, déplacée avec son chaton
            tag == "stone:main" -> "stone"
            tag.startsWith("elem:") -> "elem${elemIndex + 1}"
            side != null -> "side$side"
            tag.endsWith(":main") || tag.startsWith("halo") || tag == "plateau" || tag == "gravure" || tag.endsWith(":signet") -> "head"
            else -> null
        }
    }
    /**
     * Collier : toucher une pièce ouvre l'étape qui la règle (un rang → ses perles, un feston → les festons,
     * la pièce centrale → l'étape 3) et la surligne ; pas de panneau de sélection propre (rien ne se déplace au gizmo).
     */
    private fun pickNecklace(tag: String, name: String) {
        selTag = ""; prong = null; moveTarget = null
        if (tag.isEmpty()) { selectTags = emptyList(); selectName = ""; return }
        val group = when {
            tag.startsWith("row:") -> "row:" + tag.removePrefix("row:").substringBefore(':')
            tag.startsWith("deco:") -> "deco"
            tag.startsWith("item:") -> "item:" + tag.removePrefix("item:").substringBefore(':')   // le double en miroir (« item:k:b ») choisit l'élément
            else -> tag.substringBefore(':')
        }
        selectTags = listOf(group); selectName = name.substringBefore(" ·").replaceFirstChar { it.uppercase() }
        val free = ring.at("necklace.mode") == "libre"
        when (group.substringBefore(':')) {
            "row" -> { if (tool == "choisir") stage = 1; neckRow = (group.removePrefix("row:").toIntOrNull() ?: 1) - 1 }
            "swag", "dangle" -> { if (tool == "choisir") stage = 2 }
            "deco", "clasp" -> { if (tool == "choisir") stage = 3 }
            // pièces qui se déplacent aux flèches (comme sur une bague) : la pièce centrale et chaque élément posé
            "focal" -> { if (tool == "choisir") stage = 3; moveTarget = "neckFocal" }
            "item" -> { neckItem = (group.removePrefix("item:").toIntOrNull() ?: 1) - 1; if (tool == "choisir") stage = if (free) 2 else 3; moveTarget = "neckItem${neckItem + 1}" }
        }
    }
    /** Choisit l'élément de collier k (liste) : surligné, réglages ouverts, prêt à être déplacé aux flèches. */
    fun selectNeckItem(k: Int) {
        neckItem = k
        if (k < 0) { selectTags = emptyList(); selectName = ""; moveTarget = null; return }
        selectTags = listOf("item:${k + 1}"); selectName = "Élément ${k + 1}"; moveTarget = "neckItem${k + 1}"
    }
    /** Le chaton (central ou ajouté) auquel appartient l'élément sélectionné, ou null. */
    val chatonOfSelection: String? get() = when {
        selTag.startsWith("chaton:") -> null
        selTag.endsWith(":main") || selTag.startsWith("prong:main:") || selTag.startsWith("halo") -> "main"
        Regex("side\\d+").containsMatchIn(selTag) -> Regex("side\\d+").find(selTag)!!.value
        else -> null
    }
    fun widen() {
        val c = chatonOfSelection ?: return
        selTag = "chaton:$c"; prong = null
        if (c == "main") { selectTags = CHATON; selectName = "Chaton central (entier)"; moveTarget = "head" }
        else { selectTags = listOf("stone:$c", "low:$c", "top:$c", "prong:$c"); selectName = (ring.sides.getOrNull(c.removePrefix("side").toInt() - 1)?.optString("label") ?: "Chaton") + " (entier)"; moveTarget = c }
    }
    /**
     * Ce que « Supprimer » retirerait pour la sélection en cours (libellé de confirmation), ou null si l'élément
     * ne se supprime pas seul (pierre et griffes du chaton central, corps : ils se règlent, ils ne s'enlèvent pas).
     */
    val deleteLabel: String? get() = when {
        selTag.startsWith("elem:") && ring.elements.getOrNull(elemIndex) != null -> "Supprimer « $selectName »"
        sideIndex >= 0 && ring.sides.getOrNull(sideIndex) != null -> "Supprimer ce chaton ajouté"
        selTag.startsWith("halo") -> "Supprimer le halo"
        selTag.startsWith("pavestone") || selTag == "grain" -> "Supprimer le pavé"
        (selTag == "gravure" || selTag.endsWith(":signet")) && ring.mode == "chevaliere" && (ring.at("signet.face") as? String ?: "gravure") != "lisse" -> "Effacer la face du plateau"
        else -> null
    }
    /** Supprime la sélection (annulable comme toute modification), puis désélectionne. */
    fun deleteSelection() {
        val r = ring
        val next = when {
            selTag.startsWith("elem:") -> r.withElements(r.elements.filterIndexed { i, _ -> i != elemIndex })
            sideIndex >= 0 -> r.withSides(r.sides.filterIndexed { i, _ -> i != sideIndex })
            selTag.startsWith("halo") -> r.with("halo", 0)
            selTag.startsWith("pavestone") || selTag == "grain" -> r.with("pave", false)
            selTag == "gravure" || selTag.endsWith(":signet") -> r.with("signet.face", "lisse")
            else -> return
        }
        pick("", ""); edit(next)
    }
    /** Famille de l'élément sélectionné : choisit le panneau de réglages. */
    val selKind: String get() = when {
        selTag.isEmpty() -> ""
        selTag.startsWith("chaton:main") -> "chaton"
        selTag.startsWith("chaton:") -> "side"
        selTag == "gravure" || selTag.endsWith(":signet") -> "face"
        selTag.startsWith("prong:") -> "prong"                // griffe du chaton central ou d'un chaton ajouté
        selTag.startsWith("stone:") -> "stone"
        selTag.startsWith("top:") -> "top"
        selTag.startsWith("low:") -> "low"
        selTag.startsWith("halo") -> "halo"
        selTag.startsWith("shank") -> "shank"
        selTag.startsWith("pavestone") || selTag == "grain" -> "pave"
        selTag.startsWith("elem:") -> "elem"
        Regex("side\\d+").containsMatchIn(selTag) -> "side"
        selTag == "plateau" -> "plateau"
        else -> "other"
    }
    val elemIndex: Int get() = if (selTag.startsWith("elem:")) (selTag.removePrefix("elem:").substringBefore(':').toIntOrNull() ?: 0) - 1 else -1
    val sideIndex: Int get() = (Regex("side(\\d+)").find(selTag)?.groupValues?.get(1)?.toIntOrNull() ?: 0) - 1
    /** Décalage X/Y/Z (mm) et rotation X/Y/Z (degrés, null si l'élément ne tourne pas) de la cible du gizmo. */
    fun transformOf(target: String): Pair<List<Double>, List<Double>?> {
        val r = ring
        fun arr(o: JSONObject?, k: String) = o?.optJSONArray(k)?.let { a -> listOf(a.optDouble(0), a.optDouble(1), a.optDouble(2)) } ?: listOf(0.0, 0.0, 0.0)
        return when {
            target == "head" -> r.vec("head.off") to r.vec("head.rot")
            target == "stone" -> r.vec("head.stoneOff") to r.vec("head.stoneRot")
            target.startsWith("prong") -> r.vec("head.prong.${target.removePrefix("prong")}.off") to null
            target.startsWith("side") -> r.sides.getOrNull(target.removePrefix("side").toInt() - 1).let { arr(it, "off") to arr(it, "rot") }
            target.startsWith("elem") -> r.elements.getOrNull(target.removePrefix("elem").toInt() - 1).let { arr(it, "off") to arr(it, "rot3") }
            // collier : X = position le long du rang, Y = −longueur de la chaîne d'accroche, rotation Z = inclinaison
            target.startsWith("neck") -> neckPiece(target).let { (o, def) -> listOf(o.optDouble("s", 0.0), -o.optDouble("len", def), 0.0) to null }
            else -> listOf(0.0, 0.0, 0.0) to null
        }
    }
    fun setTransform(target: String, off: List<Double>?, rot: List<Double>?) {
        var r = ring
        fun put(list: List<JSONObject>, k: Int, key: String, v: List<Double>) = list.mapIndexed { i, s -> if (i == k) JSONObject(s.toString()).put(key, JSONArray(v)) else s }
        when {
            target == "head" -> { off?.let { r = r.with("head.off", it) }; rot?.let { r = r.with("head.rot", it) } }
            target == "stone" -> { off?.let { r = r.with("head.stoneOff", it) }; rot?.let { r = r.with("head.stoneRot", it) } }
            target.startsWith("prong") -> off?.let { r = r.with("head.prong.${target.removePrefix("prong")}.off", it) }
            target.startsWith("side") -> { val k = target.removePrefix("side").toInt() - 1; off?.let { r = r.withSides(put(r.sides, k, "off", it)) }; rot?.let { r = r.withSides(put(r.sides, k, "rot", it)) } }
            target.startsWith("elem") -> { val k = target.removePrefix("elem").toInt() - 1; off?.let { r = r.withElements(put(r.elements, k, "off", it)) }; rot?.let { r = r.withElements(put(r.elements, k, "rot3", it)) } }
            target.startsWith("neck") -> {
                val p = neckPath(target)
                off?.let { r = r.neckSet("$p.s", Math.round(it[0] * 10) / 10.0).neckSet("$p.len", (Math.round(-it[1] * 10) / 10.0).coerceIn(0.0, 300.0)) }
            }
        }
        edit(r)
    }
    /** Chemin dans cfg.necklace de la pièce visée (« focal » ou « items.k ») et longueur par défaut de sa chaîne d'accroche. */
    private fun neckPath(target: String) = if (target == "neckFocal") "focal" else "items.${target.removePrefix("neckItem").toInt() - 1}"
    private fun neckPiece(target: String): Pair<JSONObject, Double> {
        val o = ring.neckAt(neckPath(target)) as? JSONObject ?: JSONObject()
        return o to (if (o.optString("type") == "chaine" && target != "neckFocal") 40.0 else 0.0)
    }
    /** Chaton visé par la sélection : « main » (réglages head.*) ou « sideK » (réglages du chaton ajouté K). */
    val chatonKey: String get() = chatonOfSelection ?: if (selTag.startsWith("chaton:")) selTag.removePrefix("chaton:") else "main"
    private val sideK: Int get() = chatonKey.removePrefix("side").toIntOrNull()?.minus(1) ?: -1
    /** Réglage du chaton visé (« top », « prong.2.len »…), même chemin pour le central et un chaton ajouté. */
    fun hNum(key: String, def: Double): Double = if (chatonKey == "main") ring.numAt("head.$key", def) else ring.sides.getOrNull(sideK)?.let { Ring(it).numAt(key, def) } ?: def
    fun hAt(key: String): Any? = if (chatonKey == "main") ring.at("head.$key") else ring.sides.getOrNull(sideK)?.let { Ring(it).at(key) }
    fun hSet(key: String, v: Any?) {
        if (chatonKey == "main") edit(ring.with("head.$key", v))
        else edit(ring.withSides(ring.sides.mapIndexed { i, s -> if (i == sideK) Ring(s).with(key, v).json() else s }))
    }
    fun goStage(n: Int) { stage = n.coerceIn(1, 3); tool = "choisir"; pick("", "") }
}

@Composable
fun EditorScreen(m: EditorModel, catalog: Catalog, state: EngineState, onViewport: (IntRect) -> Unit, onBack: () -> Unit,
                 onOpen: (String) -> Unit, onPicker: (String) -> Unit) {
    rememberMotifDefaults(catalog)
    Column(Modifier.fillMaxSize().background(C.bg)) {
        // ---- barre du haut ----
        Row(Modifier.fillMaxWidth().padding(start = 6.dp, end = 6.dp, top = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            IconBtn(Icons.AutoMirrored.Filled.ArrowBack, "Retour", onClick = onBack)
            Column(Modifier.weight(1f)) {
                Text(m.project.name, color = C.text, fontWeight = FontWeight.SemiBold, fontSize = 16.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                Text(listOf(m.project.client, "enregistré").filter { it.isNotBlank() }.joinToString(" · "), color = C.text2, fontSize = 11.5.sp)
            }
            IconBtn(Icons.AutoMirrored.Filled.Undo, "Annuler", enabled = m.canUndo) { m.undo() }
            IconBtn(Icons.AutoMirrored.Filled.Redo, "Rétablir", enabled = m.canRedo) { m.redo() }
            if (fr.gemsofrod.cad.Copilot.available) IconBtn(Icons.Filled.AutoAwesome, "Copilote") { m.tool = if (m.tool == "copilote") "choisir" else "copilote" }
            IconBtn(Icons.Filled.Description, "Rapport") { onOpen("rapport") }
            IconBtn(Icons.Filled.PhotoCamera, "Rendu") { onOpen("rendu") }
            IconBtn(Icons.Filled.FileDownload, "Export") { onOpen("export") }
        }
        Stepper(m.stage, m.ring.stageNames) { m.goStage(it) }
        // ---- vue 3D (la WebView du moteur est posée à cet endroit par l'écran racine) ----
        Box(Modifier.fillMaxWidth().weight(1f).onGloballyPositioned { c ->
            val p = c.positionInRoot(); onViewport(IntRect(p.x.toInt(), p.y.toInt(), (p.x + c.size.width).toInt(), (p.y + c.size.height).toInt()))
        })
        // ---- panneau de réglages ----
        Column(Modifier.fillMaxWidth().height(318.dp).clip(RoundedCornerShape(topStart = 22.dp, topEnd = 22.dp)).background(C.panel)) {
            val pk = "${m.stage}|${m.tool}"
            LaunchedEffect(pk) { if (m.panelKey != pk) { if (m.panelKey.isNotEmpty()) m.panelScroll.scrollTo(0); m.panelKey = pk } }   // nouvelle étape ou nouvel outil : en haut
            Column(Modifier.weight(1f).verticalScroll(m.panelScroll).padding(horizontal = 18.dp, vertical = 10.dp)) {
                when (m.tool) {
                    "deplacer" -> MovePanel(m, catalog, onPicker)
                    "echelle" -> ScalePanel(m)
                    "epaisseur" -> ThickPanel(m)
                    "courber" -> BendPanel(m)
                    "mesurer" -> MeasurePanel(m, state, onPicker)
                    "copilote" -> CopilotPanel(m, catalog)
                    "dessin" -> PenPanel(m)
                    else -> if (m.selKind.isNotEmpty()) SelectionPanel(m, catalog, state, onPicker) else StagePanel(m, catalog, state, onPicker)
                }
            }
            NextBar(m, onDone = { onOpen("rapport") }, onExport = { onOpen("export") })
        }
    }
}

/**
 * Commandes posées sur la vue 3D (outils, vues, contrôle des liaisons). Dessinées par l'écran racine
 * AU-DESSUS de la WebView du moteur : sinon la WebView reçoit les touchers à leur place.
 * Le fond de ce calque ne capte rien : un glissé hors des boutons fait tourner la bague.
 */
@Composable
fun EditorOverlay(m: EditorModel, state: EngineState, onCamera: (String) -> Unit, modifier: Modifier) {
    val ctx = LocalContext.current
    val ref = remember(m.project.id, m.refVersion) { fr.gemsofrod.cad.Images.reference(ctx, m.project.id) }
    Box(modifier) {
        // photo ou croquis de référence, en transparence par-dessus la bague (comme un calque de dessinateur)
        if (ref != null && m.ring.at("reference.on") as? Boolean != false) {
            val k = m.ring.numAt("reference.scale", 1.0).toFloat()
            Image(ref.asImageBitmap(), null, Modifier.fillMaxSize().graphicsLayer(scaleX = k, scaleY = k, alpha = m.ring.numAt("reference.opacity", 0.45).toFloat()), contentScale = ContentScale.Fit)
        }
        ToolRail(m.tool, Modifier.align(Alignment.CenterStart).padding(start = 10.dp), necklace = m.ring.jewel == "collier") { t -> m.tool = t }
        LinkChip(state, Modifier.align(Alignment.TopStart).padding(start = 82.dp, top = 10.dp, end = 78.dp))
        Column(Modifier.align(Alignment.TopEnd).padding(top = 10.dp, end = 10.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            listOf("iso" to "ISO", "face" to "FACE", "profil" to "PROFIL", "dessus" to "DESSUS").forEach { (id, l) ->
                Text(l, color = C.text2, fontSize = 10.sp, modifier = Modifier.clip(RoundedCornerShape(8.dp)).background(C.panel.copy(alpha = 0.85f)).border(1.dp, C.line, RoundedCornerShape(8.dp)).clickable { onCamera(id) }.padding(horizontal = 9.dp, vertical = 7.dp))
            }
        }
        InfoLine(m, state, Modifier.align(Alignment.BottomCenter).padding(bottom = 8.dp))
    }
}

@Composable
private fun IconBtn(icon: ImageVector, desc: String, enabled: Boolean = true, onClick: () -> Unit) =
    Box(Modifier.size(40.dp).clip(CircleShape).clickable(enabled = enabled, onClick = onClick), contentAlignment = Alignment.Center) {
        Icon(icon, desc, tint = if (enabled) Color(0xFFCFCAC0) else C.line, modifier = Modifier.size(21.dp))
    }

@Composable
private fun Stepper(stage: Int, names: List<String>, onStage: (Int) -> Unit) {
    Row(Modifier.fillMaxWidth().padding(horizontal = 14.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        names.forEachIndexed { i, name ->
            val n = i + 1; val on = n == stage; val done = n < stage
            Row(Modifier.clickable { onStage(n) }, verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(22.dp).clip(CircleShape).background(if (on) C.gold else Color.Transparent).border(1.dp, if (on) C.gold else if (done) C.ok else C.line, CircleShape), contentAlignment = Alignment.Center) {
                    Text(if (done) "✓" else "$n", fontSize = 11.sp, color = if (on) Color(0xFF1A1408) else if (done) C.ok else C.text2)
                }
                Text(" $name", fontSize = 12.sp, color = if (on) C.gold2 else if (done) Color(0xFFCFCAC0) else C.text2, fontWeight = if (on) FontWeight.SemiBold else FontWeight.Normal, maxLines = 1)
            }
            if (i < 2) Box(Modifier.weight(1f).padding(horizontal = 6.dp).height(1.dp).background(C.line))
        }
    }
}

@Composable
private fun LinkChip(s: EngineState, modifier: Modifier) {
    val bad = s.floating.isNotEmpty()
    Row(modifier.clip(RoundedCornerShape(50)).background(C.panel.copy(alpha = 0.92f)).border(1.dp, if (bad) Color(0xFF7A2A24) else Color(0xFF2E5B45), RoundedCornerShape(50)).padding(horizontal = 11.dp, vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically) {
        Icon(if (bad) Icons.Filled.Warning else Icons.Filled.Link, null, tint = if (bad) C.err else C.ok, modifier = Modifier.size(15.dp))
        Text(
            when { s.checking -> "  Contrôle des liaisons…"; bad -> "  ${s.floating.size} ${if (s.floating.size > 1) "pièces flottantes" else "pièce flottante"} : ${s.floating.joinToString(", ")}"; s.parts > 1 -> "  ${s.parts} pièces · toutes reliées"; else -> "  ${s.parts} pièce" },
            color = if (bad) C.err else C.ok, fontSize = 11.5.sp, maxLines = 2,
        )
    }
}

@Composable
private fun ToolRail(tool: String, modifier: Modifier, necklace: Boolean = false, onTool: (String) -> Unit) {
    Column(modifier.clip(RoundedCornerShape(14.dp)).background(C.panel.copy(alpha = 0.85f)).border(1.dp, C.line, RoundedCornerShape(14.dp)).padding(5.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
        // collier : assemblage articulé posé sur le buste — on choisit et on déplace (pièce centrale, éléments), sans étirer ni courber
        TOOLS.filter { !necklace || it.first == "choisir" || it.first == "deplacer" }.forEach { (id, label, icon) ->
            val on = id == tool
            Column(Modifier.width(52.dp).clip(RoundedCornerShape(10.dp)).background(if (on) C.gold.copy(alpha = 0.15f) else Color.Transparent).clickable { onTool(id) }.padding(vertical = 5.dp),
                horizontalAlignment = Alignment.CenterHorizontally) {
                Icon(icon, label, tint = if (on) C.gold2 else Color(0xFFBDB8AE), modifier = Modifier.size(19.dp))
                Text(label, fontSize = 8.5.sp, color = if (on) C.gold2 else Color(0xFFBDB8AE))
            }
        }
    }
}

@Composable
private fun InfoLine(m: EditorModel, s: EngineState, modifier: Modifier) {
    val r = m.ring; val size = r.num("size", 54.0)
    val ring = r.sizeInfo?.let { if (r.jewel == "bague") "Tour de doigt ${fmt(size, 1)} · Ø int. ${fmt(RingSizes.diameterMm(size))} mm" else it.third.replaceFirstChar { c -> c.uppercase() } } ?: if (r.jewel == "boucle") "Boucles d’oreilles · la paire" else if (r.jewel == "dessin") "Dessin à plat" else "Bélière ${bailLabelUi(r)} · ouverture ${fmt(r.numAt("bail.size", 4.4))} mm"
    val stones = s.stones.entries.sortedByDescending { it.key }.joinToString(" · ") { "${it.value} × ${fmt(it.key)} mm" }.ifEmpty { "aucune pierre" }
    val neck = s.necklace
    val text = if (r.jewel == "collier") {
        if (neck == null) "Collier" else when (m.stage) {
            1 -> neck.lengths.joinToString(" + ") { "${fmt(it / 10, 1)} cm" } + " · ${neck.beads} perles"
            2 -> "Largeur ${fmt(neck.width / 10, 1)} cm · tombée ${fmt(neck.drop / 10, 1)} cm"
            else -> "${neck.beads} perles · ${fmt(neck.width / 10, 1)} × ${fmt(neck.drop / 10, 1)} cm"
        }
    } else when (r.mode to m.stage) {
        "chevaliere" to 1 -> "Plateau ${fmt(r.numAt("signet.w", 11.0), 1)} × ${fmt(if ((r.at("signet.shape") as? String) in listOf("rond", "carre")) r.numAt("signet.w", 11.0) else r.numAt("signet.l", 13.0), 1)} mm · hauteur ${fmt(r.numAt("signet.h", 2.4), 1)} mm"
        "chevaliere" to 3 -> {
            val n = r.elements.count { isEngraving(it.optString("type")) }
            val face = when (r.at("signet.face") as? String ?: "gravure") { "pierre" -> "Pierre du plateau · $stones"; "lisse" -> "Plateau lisse"; else -> "Monogramme « ${r.at("signet.text") as? String ?: ""} »" }
            face + if (n > 0) " · $n gravure${if (n > 1) "s" else ""}" else ""
        }
        "libre" to 1, "chevaliere" to 2, "bague" to 2 -> ring
        "libre" to 2 -> (r.elements.size + r.sides.size).let { n -> if (n == 0) "aucun élément posé" else if (n == 1) "1 élément posé" else "$n éléments posés" }
        "bague" to 1 -> "${r.stageNames[0]} · pierre ${fmt(r.num("center", 6.5))} mm"
        else -> stones
    }
    Text(text, color = Color(0xFFCFCAC0), fontSize = 11.5.sp, maxLines = 1, overflow = TextOverflow.Ellipsis,
        modifier = modifier.clip(RoundedCornerShape(50)).background(C.panel.copy(alpha = 0.85f)).padding(horizontal = 10.dp, vertical = 4.dp))
}

@Composable
private fun NextBar(m: EditorModel, onDone: () -> Unit, onExport: () -> Unit) {
    Row(Modifier.fillMaxWidth().background(C.panel).padding(horizontal = 18.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
        val names = m.ring.stageNames
        Text(if (m.stage > 1) "← ${names[m.stage - 2]}" else "", color = C.text2, fontSize = 13.sp, modifier = Modifier.clickable(enabled = m.stage > 1) { m.goStage(m.stage - 1) })
        Box(Modifier.weight(1f))
        if (m.stage == 3) {                                  // dernière étape : plans PDF et fichiers d'impression 3D à portée de main
            Row(Modifier.padding(end = 8.dp).clip(RoundedCornerShape(14.dp)).border(1.dp, C.gold, RoundedCornerShape(14.dp)).clickable(onClick = onExport).padding(horizontal = 14.dp, vertical = 11.dp),
                verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Filled.FileDownload, null, tint = C.gold2, modifier = Modifier.size(18.dp))
                Text(" Exporter", color = C.gold2, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
            }
        }
        Row(Modifier.clip(RoundedCornerShape(14.dp)).background(C.gold).clickable { if (m.stage < 3) m.goStage(m.stage + 1) else onDone() }.padding(horizontal = 18.dp, vertical = 11.dp),
            verticalAlignment = Alignment.CenterVertically) {
            Text(if (m.stage < 3) "Suivant : ${names[m.stage]}" else "Rapport", color = Color(0xFF1A1408), fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
            Icon(Icons.AutoMirrored.Filled.ArrowForward, null, tint = Color(0xFF1A1408), modifier = Modifier.padding(start = 8.dp).size(18.dp))
        }
    }
}

// ---------------- Panneaux des trois étapes ----------------

@Composable
fun PickRow(label: String, value: String, thumb: Bitmap?, onClick: () -> Unit) {
    Row(Modifier.fillMaxWidth().padding(vertical = 4.dp).clip(RoundedCornerShape(12.dp)).background(C.panel2).clickable(onClick = onClick).padding(8.dp), verticalAlignment = Alignment.CenterVertically) {
        if (thumb != null) Image(thumb.asImageBitmap(), null, Modifier.size(44.dp).clip(RoundedCornerShape(8.dp))) else Box(Modifier.size(44.dp))
        Column(Modifier.weight(1f).padding(start = 12.dp)) {
            Text(label, color = C.text2, fontSize = 11.sp); Text(value, color = C.text, fontSize = 14.5.sp)
        }
        Icon(Icons.Filled.ChevronRight, null, tint = C.text2)
    }
}

@Composable
internal fun ChatonPanel(m: EditorModel, cat: Catalog, state: EngineState, onPicker: (String) -> Unit) {
    val ctx = LocalContext.current; val r = m.ring
    val gem = cat.gem(r.str("gem", "diamant")); val cut = cat.cut(r.str("cut", "rond")); val d = r.num("center", 6.5)
    PickRow("Pierre", gem.name, Thumbs.get(ctx, "gems", gem.id)) { onPicker("gem") }
    PickRow("Taille", cut.label, Thumbs.get(ctx, "cuts", cut.id)) { onPicker("cut") }
    val ct = carats(d, gem.sg) * cut.ratio * (if (cut.style == "step") 1.08 else 1.0)
    ValueSlider("Largeur de la pierre", d, 2.0..14.0, "mm", hint = if (cut.style == "pearl") "perle" else "≈ ${fmt(ct)} ct (${gem.name.lowercase()}, estimation)") { m.edit(r.with("center", it)) }
    PickRow("Serti", cat.label(cat.settings, r.str("setting", "griffes")), Thumbs.get(ctx, "settings", r.str("setting", "griffes"))) { onPicker("setting") }
    val set = r.str("setting", "griffes")
    if ((set.startsWith("griff") || set == "couronne" || set == "tulipe") && state.prongChoices.isNotEmpty()) {
        val unit = if (set == "griffes-doubles") "paires de griffes" else if (set == "tulipe") "pétales" else "griffes"
        Label("Griffes")
        if (state.prongChoices.size == 1) Text("${state.prongCount} $unit, une par coin de la pierre (fixé par la taille ${cut.label.lowercase()})", color = Color(0xFFCFCAC0), fontSize = 13.sp)
        else {
            Chips(state.prongChoices.map { it.toString() to "$it $unit" }, state.prongCount.toString()) { m.edit(r.with("prongs", it.toInt())) }
            if (set == "couronne") Text("Une couronne compte au moins 6 griffes.", color = C.text2, fontSize = 11.sp, modifier = Modifier.padding(top = 4.dp))
            else if (cut.pointed) Text("Une griffe en V sur chaque pointe de la pierre, les autres réparties en miroir.", color = C.text2, fontSize = 11.sp, modifier = Modifier.padding(top = 4.dp))
        }
    }
    if (set in listOf("clos", "clos-ras", "invisible")) Toggle("Perlage (millegrain) sur le serti", r.at("head.millegrain") as? Boolean ?: false, "Rangée de petites billes au bord du muret, à l’ancienne") { m.edit(r.with("head.millegrain", it)) }
    PartMetal(cat, r, r.at("head.metal") as? String) { m.edit(r.with("head.metal", it)) }
    Label("Halo"); Chips(listOf("0" to "Aucun", "1" to "1 halo", "2" to "2 halos"), r.int("halo", 1).toString()) { m.edit(r.with("halo", it.toInt())) }
}

@Composable
internal fun CorpsPanel(m: EditorModel, cat: Catalog, onPicker: (String) -> Unit, withSides: Boolean = true, state: EngineState? = null) {
    val ctx = LocalContext.current; val r = m.ring; val size = r.num("size", 54.0)
    PickRow("Style du corps", cat.label(cat.shanks, r.str("shankStyle", "fendu")), Thumbs.get(ctx, "shanks", r.str("shankStyle", "fendu"))) { onPicker("shank") }
    Label("Profil"); Chips(cat.profiles.map { it.id to it.label }, r.str("profile", "confort")) { m.edit(r.with("profile", it)) }
    if (r.at("innerD") != null) {
        val jonc = r.jewel == "jonc"
        ValueSlider(if (jonc) "Diamètre intérieur du jonc" else "Diamètre intérieur de la créole", r.num("innerD", 60.0), if (jonc) 50.0..75.0 else 8.0..60.0, "mm", 1, if (jonc) "poignet : 55 à 65 mm le plus souvent" else "une paire : poids et chiffrage à doubler", step = 0.5) { m.edit(r.with("innerD", it)) }
    } else ValueSlider("Tour de doigt (taille FR)", size, 40.0..72.0, "", 1, "US ${RingSizes.usLabel(size)} · UK ${RingSizes.uk(size)} · Ø ${fmt(RingSizes.diameterMm(size))} mm", step = 0.5) { m.edit(r.with("size", it)) }
    ValueSlider("Largeur dessous", r.num("bottomW", 2.2), 1.4..4.5, "mm") { m.edit(r.with("bottomW", it)) }
    ValueSlider("Largeur sous la tête", r.num("topW", 1.7), 1.2..4.5, "mm") { m.edit(r.with("topW", it)) }
    ValueSlider("Épaisseur dessous", r.num("bottomT", 1.8), 1.0..3.0, "mm", hint = if (r.num("bottomT", 1.8) < 1.2) "sous le minimum conseillé de 1,20 mm" else null) { m.edit(r.with("bottomT", it)) }
    ValueSlider("Épaisseur sous la tête", r.num("topT", 1.5), 1.0..3.0, "mm") { m.edit(r.with("topT", it)) }
    Label("Métal"); Chips(cat.metals.map { it.id to it.label }, r.str("metal", "jaune")) { m.edit(r.with("metal", it)) }
    // évidement intérieur (Drakon « Hollow Ring ») : moins d'or, même allure de l'extérieur
    val hollow = r.at("hollow.on") as? Boolean ?: false
    Toggle("Évider l’intérieur", hollow, "Canal creusé côté doigt, parois gardées partout : bague plus légère, moins de métal") { m.edit(r.with("hollow.on", it)) }
    if (hollow) {
        ValueSlider("Épaisseur des parois", r.numAt("hollow.wall", 0.8), 0.5..1.5, "mm", hint = if (r.numAt("hollow.wall", 0.8) < 0.7) "fin : à valider avec le fondeur" else null) { m.edit(r.with("hollow.wall", it)) }
        if (state != null && !state.checking && state.hollowed == 0) Text("Corps trop fin pour être évidé avec ces parois : élargissez ou épaississez le dessous, ou réduisez les parois.", color = C.warn, fontSize = 12.sp)
    }
    if (withSides) AddChatons(m)
}

/** Chatons ajoutés sur le corps (trilogie, création libre). */
@Composable
internal fun AddChatons(m: EditorModel) {
    val r = m.ring
    Label("Chatons posés sur le corps")
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Chip("+ Ajouter un chaton", false) {
            val n = r.sides.size; val th = if (n % 2 == 0) 0.6 + 0.25 * (n / 2) else -(0.6 + 0.25 * (n / 2))
            m.edit(r.withSides(r.sides + Ring.side(th, 3.5, "Chaton ${n + 2}")))
        }
        if (r.sides.isNotEmpty()) Chip("Retirer le dernier", false) { m.edit(r.withSides(r.sides.dropLast(1))) }
    }
}

@Composable
internal fun DecorPanel(m: EditorModel, cat: Catalog, onPicker: (String) -> Unit) {
    val ctx = LocalContext.current; val r = m.ring
    if (r.mode == "bague" && r.int("halo", 1) > 0) ValueSlider("Ø pierres de halo", r.num("haloStone", 1.3), 0.8..2.2, "mm", hint = "${fmt(carats(r.num("haloStone", 1.3)), 3)} ct / pierre") { m.edit(r.with("haloStone", it)) }
    Toggle("Pavé sur les épaules", r.bool("pave", true), if (r.mode == "bague") "Commence à la sortie du chaton, s’arrête à 60°" else "Laisse la place aux motifs et au plateau") { m.edit(r.with("pave", it)) }
    if (r.bool("pave", true)) ValueSlider("Ø pierres de pavé", r.num("paveStone", 1.2), 0.8..2.2, "mm") { m.edit(r.with("paveStone", it)) }
    Label("Serti d’accompagnement"); Chips(cat.accents.map { it.id to it.label }, r.str("accent", "grains")) { m.edit(r.with("accent", it)) }
    Label("Taille des pierres d’accompagnement"); Chips(cat.accentCuts.map { it.id to it.label }, r.str("accentCut", "rond")) { m.edit(r.with("accentCut", it)) }
    val ag = cat.gem(r.str("accentGem", "diamant"))
    PickRow("Pierre d’accompagnement", ag.name, Thumbs.get(ctx, "gems", ag.id)) { onPicker("accentGem") }
}

// ---------------- Panneaux des outils ----------------

@Composable
internal fun SelBar(m: EditorModel, hint: String) {
    Row(Modifier.fillMaxWidth().padding(bottom = 10.dp).clip(RoundedCornerShape(12.dp)).background(Color(0x5516304D)).border(1.dp, Color(0xFF2B4F78), RoundedCornerShape(12.dp)).padding(12.dp),
        verticalAlignment = Alignment.CenterVertically) {
        Dot(C.sel); HGap(10)
        Column(Modifier.weight(1f)) { Text(m.selectName.ifEmpty { "Aucune sélection" }, color = C.text, fontWeight = FontWeight.SemiBold); Text(hint, color = C.text2, fontSize = 11.5.sp) }
        m.deleteLabel?.let { label ->
            Box(Modifier.size(34.dp).clip(CircleShape).clickable { m.deleteSelection() }, contentAlignment = Alignment.Center) {
                Icon(Icons.Filled.Delete, label, tint = C.err, modifier = Modifier.size(19.dp))
            }
        }
        if (m.selTag.isNotEmpty()) Box(Modifier.size(34.dp).clip(CircleShape).clickable { m.pick("", "") }, contentAlignment = Alignment.Center) {
            Icon(Icons.Filled.Close, "Désélectionner", tint = C.text2, modifier = Modifier.size(18.dp))
        }
    }
}

/** Valeur encadrée de − et + (d = −1 ou +1). */
@Composable
private fun Stepper2(text: String, modifier: Modifier, onStep: (Int) -> Unit) {
    Row(modifier, verticalAlignment = Alignment.CenterVertically) {
        Text(text, color = C.text, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f), maxLines = 1)
        listOf(Icons.Filled.Remove to -1, Icons.Filled.Add to 1).forEach { (ic, d) ->
            Box(Modifier.padding(start = 4.dp).size(width = 32.dp, height = 30.dp).clip(RoundedCornerShape(8.dp)).border(1.dp, C.line, RoundedCornerShape(8.dp)).clickable { onStep(d) },
                contentAlignment = Alignment.Center) { Icon(ic, null, tint = Color(0xFFCFCAC0), modifier = Modifier.size(16.dp)) }
        }
    }
}

@Composable
private fun MovePanel(m: EditorModel, cat: Catalog, onPicker: (String) -> Unit) {
    if (m.ring.jewel == "collier") { NeckMovePanel(m); return }
    val target = m.moveTarget
    SelBar(m, if (target == null) "Touchez un élément : motif, chaton, pierre, griffe…" else "Glissez une flèche pour déplacer, un anneau pour tourner")
    if (target == null) return
    if (target == "head" && m.selKind !in listOf("chaton", "")) Text(if (m.ring.mode == "chevaliere") "Le plateau se déplace en entier : le corps le suit." else "Cet élément se déplace avec tout son chaton.", color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(bottom = 6.dp))
    val engraving = target.startsWith("elem") && isEngraving(m.ring.elements.getOrNull(m.elemIndex)?.optString("type") ?: "")
    if (engraving) { EngraveButton(m, m.elemIndex); Text(if (m.ring.elements.getOrNull(m.elemIndex)?.optString("on") == "libre") "Partout : flèches = déplacer le projecteur, anneaux = l’orienter ; le dessin épouse le métal qu’il touche (flancs, côtés, épaules…)." else "Le calque glisse sur le métal : flèches X, Y, Z ; anneau vert = tourner le dessin, bleu = faire le tour du doigt (du plateau vers le corps), rouge = glisser en travers de l’anneau. Pour graver n’importe où, choisissez « Posé sur : Partout ».", color = C.text2, fontSize = 11.5.sp, modifier = Modifier.padding(bottom = 4.dp)) }
    if (target.startsWith("elem") && !engraving) Row(Modifier.padding(bottom = 4.dp)) { Chip("+ Ajouter un élément", false) { onPicker("motif") } }   // en haut : visible sans faire défiler
    if (target.startsWith("elem") && !engraving) ElementLook(m, cat, m.elemIndex)          // miroir et métal aussi avec l'outil Déplacer
    if (target.startsWith("side")) SideMetal(m, cat)
    val (off, rot) = m.transformOf(target)
    // une ligne par axe : position (mm) et, pour ce qui tourne, rotation (°) côte à côte — tout reste visible sans défiler
    val stepDeg = if (m.step >= 0.5) 15.0 else if (m.step >= 0.1) 5.0 else 1.0
    Label(if (rot != null) "Position (mm) · rotation (°)" else "Position (mm)")
    listOf(Triple("X", C.axisX, 0), Triple("Y", C.axisY, 1), Triple("Z", C.axisZ, 2)).forEach { (n, c, i) ->
        Row(Modifier.fillMaxWidth().padding(vertical = 3.dp).clip(RoundedCornerShape(10.dp)).background(C.panel2).border(1.dp, C.line, RoundedCornerShape(10.dp)).padding(start = 10.dp, end = 4.dp, top = 3.dp, bottom = 3.dp),
            verticalAlignment = Alignment.CenterVertically) {
            Text(n, color = c, fontWeight = FontWeight.Bold, modifier = Modifier.width(16.dp))
            Stepper2((if (off[i] > 0) "+" else "") + fmt(off[i]), Modifier.weight(1f)) { d -> m.setTransform(target, off.toMutableList().also { it[i] = Math.round((off[i] + d * m.step) * 1000) / 1000.0 }, null) }
            if (rot != null) Stepper2(fmt(rot[i], 0) + "°", Modifier.weight(1f)) { d -> m.setTransform(target, null, rot.toMutableList().also { it[i] = ((rot[i] + d * stepDeg + 540) % 360) - 180 }) }
        }
    }
    Label("Pas"); Chips(listOf("0.01", "0.05", "0.1", "0.5").map { it to it.replace('.', ',') + " mm" + when (it) { "0.5" -> " · 15°"; "0.1" -> " · 5°"; "0.05", "0.01" -> " · 1°"; else -> "" } }, m.step.toString()) { m.step = it.toDouble() }
    Row(Modifier.padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Chip("Remettre à zéro", false) { m.setTransform(target, listOf(0.0, 0.0, 0.0), if (rot != null) listOf(0.0, 0.0, 0.0) else null) }
        if (m.chatonOfSelection != null) Chip("Tout le chaton", false) { m.widen() }
    }
    if (target.startsWith("prong")) Text("Seule la pointe de la griffe se déplace ; son pied reste soudé au rail bas.", color = C.text2, fontSize = 11.5.sp, modifier = Modifier.padding(top = 6.dp))
    if (target.startsWith("elem") && !engraving) Text("Pour le glisser le long de l’anneau en épousant le corps : outil Choisir → Position sur l’anneau.", color = C.text2, fontSize = 11.5.sp, modifier = Modifier.padding(top = 6.dp))
    if (target == "head") Toggle("Le corps suit le chaton", m.ring.bool("follow", true), "Les épaules se déforment en douceur pour rester soudées") { m.edit(m.ring.with("follow", it)) }
}

@Composable
private fun ScalePanel(m: EditorModel) {
    val r = m.ring; val p = m.prong
    when (m.selKind) {
        "elem" -> { SelBar(m, "Taille du motif"); ElementSize(m, m.elemIndex); return }
        "stone" -> { SelBar(m, "Taille de la pierre"); StoneSize(m); return }
        "pave" -> { SelBar(m, "Pierres d’accompagnement"); ValueSlider("Ø pierres de pavé", r.num("paveStone", 1.2), 0.8..2.2, "mm") { m.edit(r.with("paveStone", it)) }; return }
        "halo" -> { SelBar(m, "Halo"); ValueSlider("Ø pierres de halo", r.num("haloStone", 1.3), 0.8..2.2, "mm") { m.edit(r.with("haloStone", it)) }; return }
        "plateau" -> { SelBar(m, "Dimensions du plateau"); PlateauSize(m); return }
        "side" -> { SelBar(m, "Taille du chaton ajouté"); StoneSize(m); ChatonParts(m, top = true, low = true); return }
    }
    SelBar(m, if (p == null && m.selKind !in listOf("top", "low")) "Touchez une griffe, le rail haut ou le rail bas pour le régler seul" else "Réglé seul")
    if (p != null) { ProngControls(m, p, bend = false); return }
    if (m.selKind !in listOf("top", "low")) {
        ValueSlider("Longueur de toutes les griffes", m.hNum("len", 1.0) * 100, 70.0..160.0, "%", 0, step = 5.0) { m.hSet("len", it / 100) }
        ValueSlider("Épaisseur de toutes les griffes", 2 * m.hNum("prongR", 0.36), 0.6..1.4, "mm Ø", hint = "minimum conseillé 0,70 mm") { m.hSet("prongR", it / 2) }
    }
    ChatonParts(m, top = m.selKind != "low", low = m.selKind != "top", thickness = false)
}

/** Rail haut et rail bas du chaton visé (central ou ajouté) : taille et, si demandé, épaisseur. */
@Composable
internal fun ChatonParts(m: EditorModel, top: Boolean, low: Boolean, thickness: Boolean = true) {
    if (top) {
        ValueSlider("Partie haute du chaton", m.hNum("top", 1.0) * 100, 70.0..140.0, "%", 0, "rail sous le rondiste", step = 5.0) { m.hSet("top", it / 100) }
        if (thickness) ValueSlider("Diamètre du rail haut", 2 * m.hNum("railR", 0.3), 0.4..1.4, "mm Ø") { m.hSet("railR", it / 2) }
    }
    if (low) {
        ValueSlider("Partie basse du chaton", m.hNum("bottom", 1.0) * 100, 50.0..150.0, "%", 0, "largeur du pied du panier", step = 5.0) { m.hSet("bottom", it / 100) }
        if (thickness) ValueSlider("Diamètre du rail bas", 2 * m.hNum("lowRailR", 0.32), 0.4..1.6, "mm Ø") { m.hSet("lowRailR", it / 2) }
    }
}

/** Une griffe du chaton visé : longueur, diamètre et courbure, réglés pour elle seule. */
@Composable
internal fun ProngControls(m: EditorModel, p: Int, len: Boolean = true, thick: Boolean = true, bend: Boolean = true) {
    if (len) ValueSlider("Longueur de la griffe $p", m.hNum("prong.$p.len", m.hNum("len", 1.0)) * 100, 70.0..160.0, "%", 0, step = 5.0) { m.hSet("prong.$p.len", it / 100) }
    if (thick) ValueSlider("Diamètre de la griffe $p", 2 * m.hNum("prong.$p.r", m.hNum("prongR", 0.36)), 0.6..1.4, "mm Ø", hint = "minimum conseillé 0,70 mm") { m.hSet("prong.$p.r", it / 2) }
    if (bend) ValueSlider("Courbure de la griffe $p (pétale)", m.hNum("prong.$p.bend", m.hNum("bend", 0.0)), 0.0..0.8, "mm") { m.hSet("prong.$p.bend", it) }
}

@Composable
private fun ThickPanel(m: EditorModel) {
    val r = m.ring; val p = m.prong
    when {
        p != null -> { SelBar(m, "Épaisseur de cette griffe seule"); ProngControls(m, p, len = false, bend = false); return }
        m.selKind == "top" -> { SelBar(m, "Épaisseur du rail haut"); ValueSlider("Diamètre du rail haut", 2 * m.hNum("railR", 0.3), 0.4..1.4, "mm Ø") { m.hSet("railR", it / 2) }; return }
        m.selKind == "low" -> { SelBar(m, "Épaisseur du rail bas"); ValueSlider("Diamètre du rail bas", 2 * m.hNum("lowRailR", 0.32), 0.4..1.6, "mm Ø") { m.hSet("lowRailR", it / 2) }; return }
        m.selKind == "elem" -> { SelBar(m, "Épaisseur du métal du motif"); ElementThick(m, m.elemIndex); return }
        m.selKind == "side" -> { SelBar(m, "Épaisseur du chaton ajouté"); ValueSlider("Diamètre des griffes", 2 * m.hNum("prongR", 0.36), 0.6..1.4, "mm Ø") { m.hSet("prongR", it / 2) }; ChatonParts(m, top = true, low = true); return }
        m.selKind == "shank" -> {
            SelBar(m, "Épaisseur du corps")
            ValueSlider("Épaisseur dessous", r.num("bottomT", 1.8), 1.0..3.0, "mm", hint = if (r.num("bottomT", 1.8) < 1.2) "sous le minimum conseillé de 1,20 mm" else null) { m.edit(r.with("bottomT", it)) }
            ValueSlider("Épaisseur sous la tête", r.num("topT", 1.5), 1.0..3.0, "mm") { m.edit(r.with("topT", it)) }
            return
        }
        m.selKind == "plateau" -> { SelBar(m, "Hauteur du plateau"); ValueSlider("Hauteur du plateau", r.numAt("signet.h", 2.4), 1.0..5.0, "mm") { m.edit(r.with("signet.h", it)) }; return }
    }
    val t = r.num("thick", 0.0)
    SelBar(m, "Rien de sélectionné : le réglage vaut pour tout le métal")
    ValueSlider("Épaisseur ajoutée à tout le métal", t, -0.3..0.5, "mm", hint = "Le tour de doigt ne change pas · le poids se recalcule dans le Rapport") { m.edit(r.with("thick", it)) }
    Text("Corps sous la tête : ${fmt(r.num("topT", 1.5) + t)} mm · griffes Ø ${fmt(0.72 + t)} mm", color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(top = 8.dp))
}

@Composable
private fun BendPanel(m: EditorModel) {
    val r = m.ring; val p = m.prong
    when {
        p != null -> { SelBar(m, "Courbure de cette griffe seule"); ProngControls(m, p, len = false, thick = false); return }
        m.selKind == "elem" -> { SelBar(m, "Inclinaison du motif"); ElementTilt(m, m.elemIndex); return }
        m.selKind == "side" -> { SelBar(m, "Courbure des griffes du chaton ajouté"); ValueSlider("Courbure des griffes (pétale)", m.hNum("bend", 0.0), 0.0..0.8, "mm") { m.hSet("bend", it) }; return }
    }
    SelBar(m, if (m.selKind == "shank") "Courbure du corps" else "Touchez une griffe ou un motif pour le courber seul")
    ValueSlider("Courbure du corps (en S)", r.num("shankBend", 0.0), -3.0..3.0, "mm", hint = "Courbe douce sur tout le tour, le sommet reste sous la tête") { m.edit(r.with("shankBend", it)) }
    if (r.mode == "bague" && m.selKind != "shank") ValueSlider("Courbure de toutes les griffes (pétale)", r.numAt("head.bend", 0.0), 0.0..0.8, "mm") { m.edit(r.with("head.bend", it)) }
}

@Composable
private fun MeasurePanel(m: EditorModel, s: EngineState, onPicker: (String) -> Unit) {
    val size = m.ring.num("size", 54.0); val rr = m.ring
    val sizeRows = when (rr.jewel) {
        "pendentif" -> emptyList()
        "jonc", "creole" -> listOf("Diamètre intérieur" to "${fmt(rr.num("innerD", 60.0), 1)} mm") + (if (rr.jewel == "jonc") listOf("Tour de poignet" to "≈ ${fmt(rr.num("innerD", 60.0) * Math.PI, 0)} mm") else emptyList())
        else -> listOf("Diamètre intérieur" to "${fmt(RingSizes.diameterMm(size))} mm", "Tour de doigt" to "${fmt(size, 1)} mm (FR ${fmt(size, 1)} · US ${RingSizes.usLabel(size)} · UK ${RingSizes.uk(size)})")
    }
    val rows = sizeRows + listOf(
        "Largeur de la tête" to if (s.headWidth > 0) "${fmt(s.headWidth)} mm" else "—", (if (rr.jewel == "bague") "Hauteur au-dessus du doigt" else "Hauteur de la pièce") to "${fmt(s.headHeight)} mm",
        "Encombrement (L × H × P)" to "${fmt(s.size[0])} × ${fmt(s.size[1])} × ${fmt(s.size[2])} mm",
    ) + (if (s.splitGap > 0) listOf("Écart des branches" to "${fmt(s.splitGap)} mm") else emptyList())
    rows.forEach { (a, b) ->
        Row(Modifier.fillMaxWidth().padding(vertical = 7.dp)) { Text(a, color = Color(0xFFCFCAC0), fontSize = 13.5.sp, modifier = Modifier.weight(1f)); Text(b, color = C.text, fontSize = 13.5.sp) }
    }
    // fabrication (d'après Drakon) : écart entre pierres, carte des épaisseurs
    s.gemGap?.let { g ->
        Row(Modifier.fillMaxWidth().padding(vertical = 7.dp)) {
            Text("Écart mini entre pierres", color = Color(0xFFCFCAC0), fontSize = 13.5.sp, modifier = Modifier.weight(1f))
            Text(if (g < 0) "chevauchement ${fmt(-g)} mm" else "${fmt(g)} mm", color = if (s.gemCollisions > 0) C.err else C.text, fontSize = 13.5.sp)
        }
        if (s.gemCollisions > 0) Text("${s.gemCollisions} paire${if (s.gemCollisions > 1) "s" else ""} de pierres se touchent (moins de 0,08 mm) : elles sont en rouge. Écartez-les ou réduisez leur taille.", color = C.err, fontSize = 12.sp)
    }
    Toggle("Carte des épaisseurs", m.thickness, "Rouge : moins de 0,60 mm (risque à la fonte) · orange : 0,60 à 0,80 mm · vert puis bleu : confortable à massif") { m.thickness = it }
    ReferencePanel(m, onPicker)
    if (m.thickness) Text(s.thickMin?.let { "Épaisseur mini ${fmt(it)} mm · ${fmt(s.thickShare * 100, 1)} % de la surface sous 0,60 mm" } ?: "Calcul de la carte…", color = if ((s.thickMin ?: 1.0) < 0.6) C.warn else C.text2, fontSize = 12.sp)
}

/** Photo ou croquis de référence (Drakon « Blueprint ») : affiché en transparence sur la vue 3D. */
@Composable
private fun ReferencePanel(m: EditorModel, onPicker: (String) -> Unit) {
    val ctx = LocalContext.current
    val has = remember(m.project.id, m.refVersion) { fr.gemsofrod.cad.Images.reference(ctx, m.project.id) != null }
    Label("Photo ou croquis de référence")
    if (!has) { Row { Chip("Choisir une photo ou un croquis", false) { onPicker("reference") } }; Text("Affiché en transparence sur la bague pour dessiner d’après lui (croquis du client, photo d’une bague).", color = C.text2, fontSize = 11.5.sp, modifier = Modifier.padding(top = 4.dp)); return }
    val r = m.ring
    Toggle("Afficher la référence", r.at("reference.on") as? Boolean != false) { m.edit(r.with("reference.on", it)) }
    ValueSlider("Transparence", r.numAt("reference.opacity", 0.45) * 100, 10.0..90.0, "%", 0, step = 5.0) { m.edit(r.with("reference.opacity", it / 100)) }
    ValueSlider("Taille", r.numAt("reference.scale", 1.0) * 100, 30.0..250.0, "%", 0, step = 5.0) { m.edit(r.with("reference.scale", it / 100)) }
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Chip("Changer", false) { onPicker("reference") }
        Chip("Retirer", false) { fr.gemsofrod.cad.Images.deleteReference(ctx, m.project.id); m.refVersion++ }
    }
}

/**
 * Copilote (lot 5, d'après Drakon) : une demande en français, tapée ou dictée ; Claude renvoie la création modifiée,
 * appliquée comme n'importe quelle retouche (« Annuler » la défait). Clé API Anthropic de Sébastien, payée à l'usage.
 */
@Composable
private fun CopilotPanel(m: EditorModel, cat: fr.gemsofrod.cad.Catalog) {
    val ctx = LocalContext.current; val scope = androidx.compose.runtime.rememberCoroutineScope()
    var hasKey by remember { mutableStateOf(fr.gemsofrod.cad.Copilot.apiKey(ctx) != null) }
    var keyEdit by remember { mutableStateOf(!hasKey) }
    var keyText by remember { mutableStateOf("") }
    var ask by remember { mutableStateOf("") }
    fun send() {
        val q = ask.trim(); if (q.isEmpty() || m.copilotBusy) return
        m.copilotLog.add(true to q); ask = ""; m.copilotBusy = true
        scope.launch {
            val a = fr.gemsofrod.cad.Copilot.ask(ctx, cat, m.ring, q)
            a.ring?.let { m.edit(it) }
            m.copilotLog.add(false to a.reply); m.copilotBusy = false
        }
    }
    val speech = androidx.activity.compose.rememberLauncherForActivityResult(androidx.activity.result.contract.ActivityResultContracts.StartActivityForResult()) { res ->
        res.data?.getStringArrayListExtra(android.speech.RecognizerIntent.EXTRA_RESULTS)?.firstOrNull()?.let { ask = it; send() }
    }
    Label("Copilote")
    if (keyEdit) {
        Text("Décrivez la retouche en français ; Claude (Anthropic) la fait. Il faut une clé API Anthropic (console.anthropic.com), payée à l’usage : quelques centimes par demande. La clé reste sur ce téléphone, seule la description de la bague est envoyée.", color = C.text2, fontSize = 12.sp)
        OutlinedTextField(keyText, { keyText = it }, label = { Text("Clé API Anthropic") }, singleLine = true, visualTransformation = androidx.compose.ui.text.input.PasswordVisualTransformation(), modifier = Modifier.fillMaxWidth().padding(top = 6.dp))
        Row(Modifier.padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Chip("Enregistrer la clé", false) { fr.gemsofrod.cad.Copilot.saveKey(ctx, keyText); hasKey = fr.gemsofrod.cad.Copilot.apiKey(ctx) != null; keyEdit = !hasKey; keyText = "" }
            if (hasKey) Chip("Garder l’ancienne", false) { keyEdit = false }
        }
        return
    }
    if (m.copilotLog.isEmpty()) Text("Exemples : « ajoute trois diamants de 1,5 mm sur l’épaule gauche », « passe le corps en or rose », « grave Pour toujours à l’intérieur en anglaise ».", color = C.text2, fontSize = 12.sp)
    m.copilotLog.takeLast(6).forEach { (mine, t) ->
        Text(t, color = if (mine) C.gold2 else C.text, fontSize = 13.sp, modifier = Modifier.fillMaxWidth().padding(vertical = 3.dp).clip(RoundedCornerShape(10.dp)).background(if (mine) C.panel2 else Color.Transparent).padding(8.dp))
    }
    if (m.copilotBusy) Text("Le copilote réfléchit…", color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(vertical = 4.dp))
    OutlinedTextField(ask, { ask = it }, label = { Text("Votre demande") }, modifier = Modifier.fillMaxWidth().padding(top = 4.dp), maxLines = 3)
    Row(Modifier.padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Chip(if (m.copilotBusy) "…" else "Envoyer", false) { send() }
        Chip("Dicter", false) {
            runCatching { speech.launch(android.content.Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM).putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, "fr-FR")) }
        }
        if (m.canUndo) Chip("Annuler", false) { m.undo() }
        Chip("Clé API", false) { keyEdit = true }
    }
}

internal fun bailLabelUi(r: Ring): String = BAILS.firstOrNull { it.first == ((r.at("bail.type") as? String) ?: "anneau") }?.second?.lowercase() ?: "anneau"

/** Dessiner sur la bague (mode Dessin, 01/12/2026) : un trait au doigt ou au stylet sur le métal devient un fil soudé. */
@Composable
private fun PenPanel(m: EditorModel) {
    val wires = m.ring.elements.withIndex().filter { it.value.optString("type") == "fil" }
    Text("Tracez directement sur le métal, au doigt ou au stylet : le trait suit la surface et devient un fil soudé, à moitié noyé dans le métal. Un trait commencé hors du métal fait tourner la vue.",
        color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(bottom = 6.dp))
    ValueSlider("Épaisseur du fil", m.penR * 2, 0.5..3.0, "mm Ø", step = 0.05) { m.penR = it / 2 }
    Text("${wires.size} fil(s) dessiné(s) · « Annuler » en haut retire le dernier trait. Chaque fil se sélectionne ensuite pour être déplacé, tourné ou supprimé.", color = C.text2, fontSize = 11.5.sp, modifier = Modifier.padding(top = 6.dp))
}
