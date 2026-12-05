package fr.gemsofrod.cad.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import fr.gemsofrod.cad.Catalog
import fr.gemsofrod.cad.EngineState
import fr.gemsofrod.cad.Ring
import fr.gemsofrod.cad.Thumbs
import org.json.JSONArray
import org.json.JSONObject

// Colliers montés (05/12/2026, demande de Sébastien d'après des colliers de créatrice) : rangs de perles de
// pierre sur clous à œil, festons drapés, pampilles, cabochon serti ou breloque. Réglages lus par le moteur
// (engine/src/necklace.js, cfg.necklace). Trois étapes : rangs de perles, festons et pampilles, pièce centrale.

/** Réglages du collier (copie). */
internal fun Ring.neck(): JSONObject = json().optJSONObject("necklace") ?: JSONObject()

/** Valeur sous « rows.0.pattern.1.gem » dans cfg.necklace (indices de liste compris), ou null. */
internal fun Ring.neckAt(path: String): Any? {
    var cur: Any? = neck()
    for (k in path.split('.')) { val c = cur; cur = when (c) { is JSONObject -> c.opt(k); is JSONArray -> k.toIntOrNull()?.let { c.opt(it) }; else -> null } ?: return null }
    return cur
}
internal fun Ring.neckNum(path: String, def: Double) = (neckAt(path) as? Number)?.toDouble() ?: def
internal fun Ring.neckStr(path: String, def: String) = (neckAt(path) as? String)?.ifBlank { null } ?: def

/** Copie avec la valeur remplacée sous le chemin (objets créés au besoin ; null retire la clé). */
internal fun Ring.neckSet(path: String, v: Any?): Ring {
    val n = neck(); val keys = path.split('.'); var cur: Any = n
    for ((i, k) in keys.dropLast(1).withIndex()) {
        val nextIsIndex = keys[i + 1].toIntOrNull() != null
        cur = when (val c = cur) {
            is JSONObject -> c.opt(k)?.takeIf { it is JSONObject || it is JSONArray } ?: (if (nextIsIndex) JSONArray() else JSONObject()).also { c.put(k, it) }
            is JSONArray -> c.opt(k.toInt()) ?: JSONObject().also { c.put(k.toInt(), it) }
            else -> return this
        }
    }
    when (val c = cur) {
        is JSONObject -> if (v == null) c.remove(keys.last()) else c.put(keys.last(), v)
        is JSONArray -> if (v == null) c.remove(keys.last().toInt()) else c.put(keys.last().toInt(), v)
    }
    return with("necklace", n)
}

private fun JSONArray.objects(): List<JSONObject> = (0 until length()).map { getJSONObject(it) }

/** Longueurs usuelles des colliers (nom de bijoutier → mm, fermoir compris). */
private val LENGTHS = listOf(360 to "Ras-de-cou", 420 to "Princesse", 500 to "Matinée", 600 to "Matinée longue", 760 to "Opéra", 900 to "Sautoir")
private fun lengthName(mm: Double) = LENGTHS.minByOrNull { kotlin.math.abs(it.first - mm) }!!.second

/** Panneau de l'étape en cours pour un collier. */
@Composable
internal fun NecklacePanel(m: EditorModel, cat: Catalog, state: EngineState, onPicker: (String) -> Unit) {
    when (m.stage) {
        1 -> RowsPanel(m, cat, onPicker)
        2 -> { SwagsPanel(m, cat, onPicker); Gap(6); DanglesPanel(m, cat, onPicker) }
        else -> { FocalPanel(m, cat, onPicker); Gap(6); DecoPanel(m, cat, onPicker); Gap(6); FinishPanel(m, cat) }
    }
}

/** Pastille couleur d'une perle de pierre. */
@Composable
private fun BeadDot(color: Int, size: Int = 22) = Box(Modifier.size(size.dp).clip(CircleShape).background(Color(0xFF000000.toInt() or color)).border(1.dp, C.line, CircleShape))

/** Ligne « pierre de la perle » : pastille, nom, ouvre la liste des 36 perles de pierre. */
@Composable
private fun BeadRow(label: String, cat: Catalog, gem: String, onClick: () -> Unit) {
    val b = cat.neck.bead(gem)
    Row(Modifier.fillMaxWidth().padding(vertical = 3.dp).clip(RoundedCornerShape(12.dp)).background(C.panel2).clickable(onClick = onClick).padding(10.dp), verticalAlignment = Alignment.CenterVertically) {
        BeadDot(b.color, 26)
        Column(Modifier.weight(1f).padding(start = 10.dp)) { Text(label, color = C.text2, fontSize = 11.sp); Text(b.label, color = C.text, fontSize = 14.sp) }
        Text("Changer", color = C.gold2, fontSize = 12.sp)
    }
}

// ---------------- Étape 1 : rangs de perles ----------------

@Composable
private fun RowsPanel(m: EditorModel, cat: Catalog, onPicker: (String) -> Unit) {
    val r = m.ring; val rows = (r.neckAt("rows") as? JSONArray)?.objects() ?: emptyList()
    val k = m.neckRow.coerceIn(0, (rows.size - 1).coerceAtLeast(0))
    Text("Chaque rang suit le cou sur le buste. Les perles de pierre se montent sur clous à œil (chapelet), entre des bouts de chaîne, ou enfilées.", color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(bottom = 4.dp))
    Row(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalAlignment = Alignment.CenterVertically) {
        rows.forEachIndexed { i, _ -> Chip("Rang ${i + 1}", i == k) { m.neckRow = i } }
        if (rows.size < 4) Chip("+ Rang", false) {
            val last = rows.lastOrNull() ?: JSONObject()
            // un rang de plus, un peu plus long que le précédent (colliers superposés)
            val add = JSONObject(last.toString()).put("length", (last.optDouble("length", 420.0) + 50).coerceAtMost(900.0))
            m.edit(r.neckSet("rows", JSONArray(rows + add))); m.neckRow = rows.size
        }
    }
    val row = rows.getOrNull(k) ?: return
    val p = "rows.$k"; val type = row.optString("type", "chapelet")
    fun set(key: String, v: Any?) = m.edit(r.neckSet("$p.$key", v))
    Label("Montage"); Chips(cat.neck.rows.map { it.id to it.label }, type) { set("type", it) }
    val len = row.optDouble("length", 420.0)
    ValueSlider("Longueur", len, 300.0..900.0, "mm", 0, "${lengthName(len)} · fermoir compris", step = 5.0) { set("length", it) }
    if (type != "chaine") ValueSlider("Partie perlée devant", row.optDouble("front", 0.6) * 100, 10.0..100.0, "%", 0, "le reste du tour est en chaîne jusqu’au fermoir", step = 5.0) { set("front", it / 100) }
    if (type == "espacees") ValueSlider("Chaîne entre deux perles", row.optDouble("step", 14.0), 4.0..40.0, "mm", 0, step = 1.0) { set("step", it) }
    Label("Chaîne"); Chips(cat.neck.chains.map { it.id to it.label }, row.optString("chain", "forcat")) { set("chain", it) }
    if (type != "chaine") {
        Toggle("Perles intercalaires", row.optBoolean("spacer"), "Petite perle de métal de chaque côté de chaque perle de pierre") { set("spacer", it) }
        Label("Motif de perles (répété)")
        val pat = row.optJSONArray("pattern")?.objects() ?: emptyList()
        pat.forEachIndexed { j, b ->
            val q = "$p.pattern.$j"
            Column(Modifier.fillMaxWidth().padding(vertical = 4.dp).clip(RoundedCornerShape(14.dp)).border(1.dp, C.line, RoundedCornerShape(14.dp)).padding(8.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.weight(1f)) { BeadRow("Perle ${j + 1}", cat, b.optString("gem", "perle")) { onPicker("neck:bead:$q.gem") } }
                    if (pat.size > 1) Icon(Icons.Filled.Delete, "Retirer", tint = C.text2, modifier = Modifier.padding(start = 6.dp).size(22.dp).clickable { m.edit(r.neckSet("$p.pattern", JSONArray(pat.filterIndexed { i, _ -> i != j }))) })
                }
                Chips(cat.neck.shapes.map { it.id to it.label.substringBefore(" (") }, b.optString("shape", "ronde")) { m.edit(r.neckSet("$q.shape", it)) }
                ValueSlider("Ø", b.optDouble("d", 6.0), 2.0..20.0, "mm", 1, step = 0.5) { m.edit(r.neckSet("$q.d", it)) }
            }
        }
        if (pat.size < 6) Row(Modifier.padding(top = 4.dp)) { Chip("+ Perle dans le motif", false) {
            val last = pat.lastOrNull() ?: JSONObject().put("gem", "perle").put("d", 6.0).put("shape", "ronde")
            m.edit(r.neckSet("$p.pattern", JSONArray(pat + JSONObject(last.toString())))); onPicker("neck:bead:$p.pattern.${pat.size}.gem")
        } }
    }
    if (rows.size > 1) Row(Modifier.padding(top = 10.dp)) { Chip("Supprimer le rang ${k + 1}", false) {
        var n = r.neckSet("rows", JSONArray(rows.filterIndexed { i, _ -> i != k }))
        // festons et pièce centrale accrochés à un rang qui disparaît : repris sur le 1er rang
        listOf("swags.row", "focal.row").forEach { key -> if ((n.neckNum(key, 0.0)).toInt() >= rows.size - 1) n = n.neckSet(key, 0) }
        m.neckRow = 0; m.edit(n)
    } }
}

// ---------------- Étape 2 : festons et pampilles ----------------

@Composable
private fun SwagsPanel(m: EditorModel, cat: Catalog, onPicker: (String) -> Unit) {
    val r = m.ring; val n = r.neckNum("swags.count", 0.0).toInt(); val rows = (r.neckAt("rows") as? JSONArray)?.length() ?: 1
    fun set(key: String, v: Any?) = m.edit(r.neckSet("swags.$key", v))
    Label("Festons")
    Text("Chaînes drapées entre deux points du rang, sur un à trois étages.", color = C.text2, fontSize = 12.sp)
    ValueSlider("Nombre de festons", n.toDouble(), 0.0..9.0, if (n == 0) "(aucun)" else "", 0, step = 1.0) { set("count", it.toInt()) }
    if (n == 0) return
    ValueSlider("Étages", r.neckNum("swags.levels", 2.0), 1.0..3.0, "", 0, step = 1.0) { set("levels", it.toInt()) }
    ValueSlider("Tombée", r.neckNum("swags.drop", 14.0), 4.0..40.0, "mm", 0, step = 1.0) { set("drop", it) }
    ValueSlider("Largeur couverte", r.neckNum("swags.span", 0.42) * 100, 10.0..90.0, "% du tour", 0, step = 5.0) { set("span", it / 100) }
    if (rows > 1) { Label("Accrochés au"); Chips((0 until rows).map { "$it" to "Rang ${it + 1}" }, "${r.neckNum("swags.row", 0.0).toInt()}") { set("row", it.toInt()) } }
    val style = r.neckStr("swags.style", "chaine")
    Label("Style"); Chips(listOf("chaine" to "Chaîne", "mixte" to "Chaîne et perles", "perles" to "Tout en perles"), style) { set("style", it) }
    if (style != "perles") { Label("Chaîne des festons"); Chips(cat.neck.chains.map { it.id to it.label }, r.neckStr("swags.chain", "fine")) { set("chain", it) } }
    if (style != "chaine" || r.neckNum("swags.beads", 1.0) > 0) {
        if (style != "perles") ValueSlider("Perles par feston", r.neckNum("swags.beads", 1.0), 0.0..5.0, "", 0, step = 1.0) { set("beads", it.toInt()) }
        BeadRow("Perles des festons", cat, r.neckStr("swags.gem", "perle")) { onPicker("neck:bead:swags.gem") }
        ValueSlider("Ø des perles", r.neckNum("swags.d", 4.0), 2.0..12.0, "mm", 1, step = 0.5) { set("d", it) }
    } else Row { Chip("+ Perles sur les festons", false) { set("beads", 1) } }
}

@Composable
private fun DanglesPanel(m: EditorModel, cat: Catalog, onPicker: (String) -> Unit) {
    val r = m.ring; val n = r.neckNum("dangles.count", 0.0).toInt()
    fun set(key: String, v: Any?) = m.edit(r.neckSet("dangles.$key", v))
    Label("Pampilles")
    Text("Chaînettes terminées par une perle sur clou à tête.", color = C.text2, fontSize = 12.sp)
    ValueSlider("Nombre de pampilles", n.toDouble(), 0.0..15.0, if (n == 0) "(aucune)" else "", 0, step = 1.0) { set("count", it.toInt()) }
    if (n == 0) return
    val hasFocal = r.neckStr("focal.type", "cabochon") != "aucun"
    Label("Accrochées"); Chips(listOf("centre" to "Au centre du rang", "rang" to "Le long du rang", "festons" to "Sous les festons") + (if (hasFocal) listOf("focal" to "Sous la pièce centrale") else emptyList()), r.neckStr("dangles.at", "centre")) { set("at", it) }
    ValueSlider("Longueur", r.neckNum("dangles.len", 30.0), 4.0..80.0, "mm", 0, step = 1.0) { set("len", it) }
    Toggle("Longueurs en dégradé", r.neckAt("dangles.graded") as? Boolean ?: true, "Plus longues au milieu, plus courtes vers les côtés") { set("graded", it) }
    Label("Chaînette"); Chips(cat.neck.chains.map { it.id to it.label }, r.neckStr("dangles.chain", "fine")) { set("chain", it) }
    BeadRow("Perle au bout", cat, r.neckStr("dangles.gem", "perle")) { onPicker("neck:bead:dangles.gem") }
    Chips(cat.neck.shapes.map { it.id to it.label.substringBefore(" (") }, r.neckStr("dangles.shape", "goutte")) { set("shape", it) }
    ValueSlider("Ø de la perle", r.neckNum("dangles.d", 5.0), 2.0..14.0, "mm", 1, step = 0.5) { set("d", it) }
}

// ---------------- Étape 3 : pièce centrale, breloques, finitions ----------------

@Composable
private fun FocalPanel(m: EditorModel, cat: Catalog, onPicker: (String) -> Unit) {
    val r = m.ring; val ctx = LocalContext.current; val type = r.neckStr("focal.type", "cabochon")
    fun set(key: String, v: Any?) = m.edit(r.neckSet("focal.$key", v))
    Label("Pièce centrale")
    Chips(listOf("aucun" to "Sans", "cabochon" to "Pierre sertie", "breloque" to "Breloque"), type) { set("type", it) }
    when (type) {
        "cabochon" -> {
            val g = cat.gem(r.neckStr("focal.gem", "labradorite")); val c = cat.cut(r.neckStr("focal.cut", "cabochon-poire"))
            PickRow("Pierre", g.name, Thumbs.get(ctx, "gems", g.id)) { onPicker("neck:gem:focal.gem") }
            PickRow("Taille", c.label, Thumbs.get(ctx, "cuts", c.id)) { onPicker("neck:cut:focal.cut") }
            ValueSlider("Largeur de la pierre", r.neckNum("focal.w", 9.0), 5.0..30.0, "mm", 1, "longueur ${fmt(r.neckNum("focal.w", 9.0) * c.ratio, 1)} mm", step = 0.5) { set("w", it) }
            Label("Cadre"); Chips(cat.neck.frames.map { it.id to it.label }, r.neckStr("focal.frame", "dentelle")) { set("frame", it) }
            Toggle("Pointe en haut", r.neckAt("focal.flip") as? Boolean ?: false, "Retourne une poire, un cœur ou une goutte") { set("flip", it) }
            Text("Le serti (muret, fond, cadre, bélière) sort en un seul morceau à couler : c’est la pièce exportée en STL.", color = C.text2, fontSize = 11.5.sp, modifier = Modifier.padding(top = 2.dp))
        }
        "breloque" -> {
            val mo = cat.motif(r.neckStr("focal.motif", "libellule"))
            PickRow("Motif", mo.label, Thumbs.get(ctx, "motifs", mo.id)) { onPicker("neck:motif:focal.motif") }
            ValueSlider("Taille", r.neckNum("focal.size", 22.0), 8.0..45.0, "mm", 0, step = 1.0) { set("size", it) }
        }
    }
    val rows = (r.neckAt("rows") as? JSONArray)?.length() ?: 1
    if (type != "aucun" && rows > 1) { Label("Accrochée au"); Chips((0 until rows).map { "$it" to "Rang ${it + 1}" }, "${r.neckNum("focal.row", 0.0).toInt()}") { set("row", it.toInt()) } }
}

@Composable
private fun DecoPanel(m: EditorModel, cat: Catalog, onPicker: (String) -> Unit) {
    val r = m.ring; val ctx = LocalContext.current; val type = r.neckStr("deco.type", "aucun")
    fun set(key: String, v: Any?) = m.edit(r.neckSet("deco.$key", v))
    Label("Petites breloques")
    Chips(listOf("non" to "Sans", "oui" to "Avec"), if (type == "aucun") "non" else "oui") { if (it == "non") set("type", "aucun") else onPicker("neck:motif:deco.type") }
    if (type == "aucun") return
    val mo = cat.motif(type)
    PickRow("Motif", mo.label, Thumbs.get(ctx, "motifs", mo.id)) { onPicker("neck:motif:deco.type") }
    ValueSlider("Taille", r.neckNum("deco.size", 7.0), 4.0..16.0, "mm", 0, step = 1.0) { set("size", it) }
    Label("Posées"); Chips(listOf("festons" to "Entre les festons", "rang" to "Le long du rang"), r.neckStr("deco.at", "festons")) { set("at", it) }
    if (r.neckStr("deco.at", "festons") == "festons" && r.neckNum("swags.count", 0.0) < 2) Text("Ajoutez au moins deux festons (étape 2) : les breloques se posent à leurs points d’accroche.", color = C.gold2, fontSize = 11.5.sp)
}

@Composable
private fun FinishPanel(m: EditorModel, cat: Catalog) {
    val r = m.ring
    Label("Fermoir")
    ValueSlider("Chaînette de rallonge", r.neckNum("clasp.ext", 50.0), 0.0..120.0, "mm", 0, "terminée par une petite goutte de la 1re perle du motif", step = 5.0) { m.edit(r.neckSet("clasp.ext", it)) }
    Label("Métal des apprêts")
    Chips(cat.neck.metals.map { it.id to it.label }, r.str("metal", "acier-dore")) { m.edit(r.with("metal", it)) }
    Toggle("Buste de présentation", r.neckAt("bust") as? Boolean ?: true, "Le collier reste posé à l’identique ; le buste n’est ni pesé ni exporté") { m.edit(r.neckSet("bust", it)) }
}

/** Liste des perles de pierre (perlerie) : pastille de couleur, nom. */
@Composable
internal fun BeadPickerScreen(cat: Catalog, current: String, onBack: () -> Unit, onPick: (String) -> Unit) {
    Column(Modifier.fillMaxSize().background(C.bg)) {
        TopBar("Perle de pierre", "${cat.neck.beads.size} pierres", onBack)
        Column(Modifier.fillMaxWidth().weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 14.dp)) {
            cat.neck.beads.forEach { b ->
                Row(Modifier.fillMaxWidth().padding(vertical = 3.dp).clip(RoundedCornerShape(10.dp)).background(C.panel).border(1.dp, if (b.id == current) C.gold else Color(0xFF1F232A), RoundedCornerShape(10.dp))
                    .clickable { onPick(b.id) }.padding(10.dp), verticalAlignment = Alignment.CenterVertically) {
                    BeadDot(b.color, 30)
                    Text(b.label, color = C.text, fontSize = 14.sp, modifier = Modifier.weight(1f).padding(start = 12.dp))
                    if (b.id == current) Text("✓", color = C.gold2, fontSize = 16.sp)
                }
            }
            Gap(24)
        }
    }
}
