@file:OptIn(androidx.compose.foundation.layout.ExperimentalLayoutApi::class)

package fr.gemsofrod.cad.ui

import fr.gemsofrod.cad.tr
import fr.gemsofrod.cad.trName
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import fr.gemsofrod.cad.Catalog
import fr.gemsofrod.cad.EngineState
import fr.gemsofrod.cad.Item
import fr.gemsofrod.cad.Ring
import fr.gemsofrod.cad.Thumbs
import org.json.JSONArray
import org.json.JSONObject

// Oreille composée (13/12/2026, demande de Sébastien d'après une planche de perceur) : une oreille de présentation et
// ses trous, un bijou par trou, lu par le moteur (engine/src/piercing.js, cfg.ear). Chaque bijou se règle de part et
// d'autre de la peau : décor posé sur la face avant, tige qui traverse l'épaisseur réelle de l'oreille, fermoir derrière
// (poussette papillon, disque plat, bille vissée) ; un anneau passe dans le trou. Trois étapes : trous, bijoux, finitions.

/** Un trou de l'oreille : bijoux possibles et réglages de départ de chacun (calculés par le moteur, catalog.json). */
data class EarHole(val id: String, val label: String, val edge: Boolean, val fold: Boolean, val types: List<String>, val defaults: Map<String, JSONObject>)
data class EarCatalog(val holes: List<EarHole> = emptyList(), val types: List<Item> = emptyList(), val backs: List<Item> = emptyList(),
                      val skins: List<Item> = emptyList(), val sets: List<Item> = emptyList(), val start: JSONObject = JSONObject()) {
    fun hole(id: String) = holes.firstOrNull { it.id == id }
    fun jewel(at: String, type: String): JSONObject = JSONObject((hole(at)?.defaults?.get(type) ?: JSONObject().put("at", at).put("type", type)).toString())
    /** Bijou posé quand on ajoute un trou : une puce, ou le seul bijou possible (la barre de l'industriel). */
    fun first(at: String): JSONObject {
        val h = hole(at) ?: return JSONObject().put("at", at).put("type", "puce")
        return jewel(at, if ("puce" in h.types) "puce" else h.types.firstOrNull() ?: "puce")
    }
    companion object {
        fun parse(o: JSONObject?): EarCatalog {
            o ?: return EarCatalog()
            fun its(k: String) = o.optJSONArray(k)?.let { a -> (0 until a.length()).map { a.getJSONObject(it).let { j -> Item(j.getString("id"), tr(j.getString("label"))) } } } ?: emptyList()
            val holes = o.optJSONArray("holes")?.let { a -> (0 until a.length()).map { a.getJSONObject(it).let { h ->
                val d = h.optJSONObject("defaults") ?: JSONObject()
                EarHole(h.getString("id"), tr(h.getString("label")), h.optBoolean("edge"), h.optBoolean("fold"),
                    h.optJSONArray("types")?.let { t -> (0 until t.length()).map { t.getString(it) } } ?: emptyList(),
                    d.keys().asSequence().associateWith { d.getJSONObject(it) })
            } } } ?: emptyList()
            return EarCatalog(holes, its("types"), its("backs"), its("skins"), its("sets"), o.optJSONObject("start") ?: JSONObject())
        }
    }
}

/** Réglages de l'oreille (copie). */
internal fun Ring.ear(): JSONObject = json().optJSONObject("ear") ?: JSONObject()
internal fun Ring.earHoles(): List<JSONObject> = ear().optJSONArray("holes")?.let { a -> (0 until a.length()).map { a.getJSONObject(it) } } ?: emptyList()
internal fun Ring.withEar(key: String, v: Any?): Ring { val e = ear(); if (v == null) e.remove(key) else e.put(key, v); return with("ear", e) }
internal fun Ring.withEarHoles(list: List<JSONObject>): Ring = withEar("holes", JSONArray(list))
/** Copie avec le bijou du trou `at` modifié (clé → valeur, null retire la clé). */
internal fun Ring.withJewel(at: String, key: String, v: Any?): Ring = withEarHoles(earHoles().map { j ->
    if (j.optString("at") != at) j else JSONObject(j.toString()).also { if (v == null) it.remove(key) else it.put(key, v) } })

/** Panneau de l'étape en cours pour une oreille. */
@Composable
internal fun EarPanel(m: EditorModel, cat: Catalog, state: EngineState, onPicker: (String) -> Unit) {
    when (m.stage) {
        1 -> HolesPanel(m, cat)
        2 -> JewelsPanel(m, cat, state, onPicker)
        else -> EarFinishPanel(m, cat, state)
    }
}

// ---------------- Étape 1 : trous ----------------

@Composable
private fun HolesPanel(m: EditorModel, cat: Catalog) {
    val r = m.ring; val used = r.earHoles().map { it.optString("at") }.toSet()
    Text(tr("Choisissez les trous percés, autant que vous voulez. Chaque trou reçoit son bijou à l’étape suivante. Les points gris sur l’oreille sont les trous libres : touchez-en un pour l’ajouter."), color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(bottom = 4.dp))
    Label(tr("Oreille"))
    Chips(listOf("droite" to tr("Droite"), "gauche" to tr("Gauche")), r.ear().optString("side", "droite")) { m.edit(r.withEar("side", it)) }
    Label(tr("Trous percés ({0})", used.size))
    FlowRow(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
        cat.ear.holes.forEach { h ->
            Chip(h.label, h.id in used) {
                val list = r.earHoles()
                m.edit(if (h.id in used) r.withEarHoles(list.filter { it.optString("at") != h.id }) else r.withEarHoles(list + cat.ear.first(h.id)))
                if (h.id !in used) m.earHole = h.id
            }
        }
    }
    Text(tr("Lobe, 2e et 3e trou : tige de 0,8 mm et poussette. Cartilage : tige de 1,2 mm et disque plat, comme chez les perceurs."), color = C.text2, fontSize = 11.sp, modifier = Modifier.padding(top = 8.dp))
}

// ---------------- Étape 2 : un bijou par trou ----------------

@Composable
private fun JewelsPanel(m: EditorModel, cat: Catalog, state: EngineState, onPicker: (String) -> Unit) {
    val r = m.ring; val holes = r.earHoles()
    if (holes.isEmpty()) { Text(tr("Aucun trou choisi : ajoutez-en à l’étape Trous."), color = C.text2, fontSize = 12.sp); return }
    val at = holes.map { it.optString("at") }.let { l -> if (m.earHole in l) m.earHole else l.first() }
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        FlowRow(Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
            holes.forEach { j -> val id = j.optString("at"); Chip(cat.ear.hole(id)?.label ?: id, id == at) { m.selectEarHole(id) } }
        }
    }
    val j = holes.first { it.optString("at") == at }; val hole = cat.ear.hole(at)
    val type = j.optString("type", "puce")
    fun set(key: String, v: Any?) = m.edit(r.withJewel(at, key, v))
    fun num(key: String, def: Double) = if (j.has(key)) j.optDouble(key, def) else def
    Row(Modifier.fillMaxWidth().padding(top = 6.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(tr("Bijou du trou « {0} »", hole?.label ?: at), color = C.text, fontSize = 15.sp, modifier = Modifier.weight(1f))
        Icon(Icons.Filled.Delete, tr("Retirer ce bijou"), tint = C.text2, modifier = Modifier.clip(RoundedCornerShape(8.dp)).clickable { m.edit(r.withEarHoles(holes.filter { it.optString("at") != at })) }.padding(6.dp))
    }
    Label(tr("Bijou"))
    Chips((hole?.types ?: listOf(type)).map { it to cat.label(cat.ear.types, it) }, type) { t ->
        // un autre bijou repart de ses réglages de départ, en gardant la pierre, le métal et le fermoir choisis
        val n = cat.ear.jewel(at, t); listOf("gem", "metal", "back").forEach { k -> if (j.has(k) && k != "back" || (k == "back" && j.has(k) && t !in listOf("anneau", "clicker", "barre"))) n.put(k, j.get(k)) }
        m.edit(r.withEarHoles(holes.map { if (it.optString("at") == at) n else it }))
    }
    val ctx = LocalContext.current
    @Composable fun gemRow(label: String, key: String, def: String) { val g = cat.gem(j.optString(key, def)); PickRow(label, g.name, Thumbs.get(ctx, "gems", g.id)) { onPicker("ear:gem:$at.$key") } }
    @Composable fun cutRow(label: String, key: String, def: String) { val c = cat.cut(j.optString(key, def)); PickRow(label, c.label, Thumbs.get(ctx, "cuts", c.id)) { onPicker("ear:cut:$at.$key") } }
    when (type) {
        "puce" -> {
            Text(tr("Pierre sertie posée sur la peau, tige au travers de l’oreille, fermoir derrière."), color = C.text2, fontSize = 12.sp)
            Label(tr("Serti")); Chips(cat.ear.sets.map { it.id to it.label }, j.optString("set", "griffes")) { set("set", it) }
            if (j.optString("set") != "bille") { gemRow(tr("Pierre"), "gem", "diamant"); cutRow(tr("Taille"), "cut", "rond") }
            ValueSlider(if (j.optString("set") == "bille") tr("Diamètre de la bille") else tr("Taille de la pierre"), num("size", 3.0), 1.5..8.0, "mm", 1, step = 0.1) { set("size", it) }
        }
        "grappe" -> {
            gemRow(tr("Pierre du cœur"), "gem", "saphir")
            ValueSlider(tr("Pierre du cœur"), num("size", 2.8), 1.5..5.0, "mm", 1, step = 0.1) { set("size", it) }
            gemRow(tr("Pierres des pétales"), "petalGem", "diamant")
            ValueSlider(tr("Pétales"), num("petal", 2.1), 1.2..4.0, "mm", 1, step = 0.1) { set("petal", it) }
            ValueSlider(tr("Nombre de pétales"), num("n", 6.0), 5.0..8.0, "", 0, step = 1.0) { set("n", it.toInt()) }
        }
        "eventail" -> {
            gemRow(tr("Pierre"), "gem", "diamant"); cutRow(tr("Taille"), "cut", "marquise")
            ValueSlider(tr("Nombre de pierres"), num("n", 5.0), 3.0..7.0, "", 0, step = 1.0) { set("n", it.toInt()) }
            ValueSlider(tr("Largeur des pierres"), num("size", 1.55), 1.0..3.0, "mm", 2) { set("size", it) }
            ValueSlider(tr("Ouverture de l’éventail"), num("spread", 88.0), 40.0..160.0, "°", 0, step = 1.0) { set("spread", it) }
        }
        "grimpeur" -> {
            Text(tr("Les pierres montent le long du bourrelet (hélix, anthélix) en suivant son sommet ; la première est sur le trou."), color = C.text2, fontSize = 12.sp)
            gemRow(tr("Pierre"), "gem", "diamant")
            ValueSlider(tr("Nombre de pierres"), num("n", 5.0), 3.0..9.0, "", 0, step = 1.0) { set("n", it.toInt()) }
            ValueSlider(tr("Longueur"), num("len", 12.0), 5.0..22.0, "mm", 1, step = 0.5) { set("len", it) }
            ValueSlider(tr("Pierre du milieu"), num("size", 2.6), 1.2..4.0, "mm", 1, step = 0.1) { set("size", it) }
            ValueSlider(tr("Pierres des bouts"), num("small", 1.6), 1.0..3.0, "mm", 1, step = 0.1) { set("small", it) }
            ValueSlider(tr("Direction"), num("dir", -96.0), -180.0..180.0, "°", 0, step = 1.0) { set("dir", it) }
            Label(tr("Taille de la pierre du milieu"))
            Chips(listOf("" to tr("Comme les autres"), "poire" to cat.cut("poire").label, "marquise" to cat.cut("marquise").label, "ovale" to cat.cut("ovale").label), j.optString("middle", "")) { set("middle", it.ifEmpty { null }) }
        }
        "pendant" -> {
            gemRow(tr("Pierre du haut"), "gem", "diamant")
            ValueSlider(tr("Pierre du haut"), num("size", 2.0), 1.2..4.0, "mm", 1, step = 0.1) { set("size", it) }
            gemRow(tr("Pierre qui pend"), "dropGem", "diamant"); cutRow(tr("Taille de la pierre qui pend"), "drop", "marquise")
            ValueSlider(tr("Largeur de la pierre qui pend"), num("dropSize", 2.2), 1.2..5.0, "mm", 1, step = 0.1) { set("dropSize", it) }
        }
        "anneau", "clicker" -> {
            Text(if (hole?.fold == true) tr("Le trou traverse un pli du cartilage : l’anneau passe dans le pli et pend devant l’oreille.") else tr("L’anneau passe dans le trou et enjambe le bord de l’oreille."), color = C.text2, fontSize = 12.sp)
            val wire = num("wire", 1.0); val R = num("R", 4.0)
            ValueSlider(tr("Diamètre intérieur"), 2 * (R - wire / 2), 3.0..20.0, "mm", 1, step = 0.1, hint = state.ear?.holes?.firstOrNull { it.at == at }?.takeIf { it.fitted }?.let { tr("Agrandi à {0} mm pour ne toucher la peau qu’au trou", fmt(it.inner ?: 0.0, 1)) }) { set("R", it / 2 + wire / 2) }
            ValueSlider(tr("Épaisseur du fil"), wire, 0.8..2.0, "mm", 1, step = 0.1) { set("wire", it); set("R", R - wire / 2 + it / 2) }
            if (hole?.fold != true) ValueSlider(tr("Inclinaison vers l’oreille"), num("tilt", 45.0), 0.0..85.0, "°", 0, step = 1.0) { set("tilt", it) }
            ValueSlider(tr("Pierres serties sur l’anneau"), num("stones", 0.0), 0.0..15.0, "", 0, step = 1.0) { set("stones", it.toInt()) }
            if (num("stones", 0.0) > 0) gemRow(tr("Pierre"), "gem", "diamant")
            if (type == "anneau") Toggle(tr("Anneau torsadé"), j.optBoolean("twist"), tr("Trois brins tressés")) { set("twist", it) }
            if (type == "clicker") { Label(tr("Pierre du milieu")); Chips(listOf("" to tr("Aucune"), "marquise" to cat.cut("marquise").label, "poire" to cat.cut("poire").label, "rond" to cat.cut("rond").label), j.optString("middle", "")) { set("middle", it.ifEmpty { null }) } }
        }
        "barre" -> {
            Text(tr("La barre traverse deux fois le cartilage du rebord ; ses bouts restent cachés dans le repli, seules les billes ressortent."), color = C.text2, fontSize = 12.sp)
            ValueSlider(tr("Épaisseur de la barre"), num("wire", 1.6), 1.2..2.0, "mm", 1, step = 0.1) { set("wire", it) }
            ValueSlider(tr("Diamètre des billes"), num("ball", 3.2), 2.4..4.0, "mm", 1, step = 0.1) { set("ball", it) }
        }
        "libre" -> FreeEarPanel(m, cat, j, at, onPicker)
    }
    if (type !in listOf("anneau", "clicker", "barre")) {
        Label(tr("Fermoir derrière l’oreille")); Chips(cat.ear.backs.map { it.id to it.label }, j.optString("back", if (at.startsWith("lobe")) "papillon" else "disque")) { set("back", it) }
        state.ear?.holes?.firstOrNull { it.at == at }?.let { h -> if (h.post != null) Text(tr("Tige Ø {0} × {1} mm pour {2} mm d’oreille à cet endroit", fmt(h.gauge, 1), fmt(h.post, 1), fmt(h.skin, 1)), color = C.text2, fontSize = 11.sp) }
    }
    if (type != "barre") {
        Label(tr("Position"))
        val off = j.optJSONArray("off") ?: JSONArray(listOf(0.0, 0.0))
        ValueSlider(tr("Décaler vers l’arrière"), off.optDouble(0, 0.0), -2.0..2.0, "mm", 1, step = 0.1) { set("off", JSONArray(listOf(it, off.optDouble(1, 0.0)))) }
        ValueSlider(tr("Décaler vers le haut"), off.optDouble(1, 0.0), -2.0..2.0, "mm", 1, step = 0.1) { set("off", JSONArray(listOf(off.optDouble(0, 0.0), it))) }
        ValueSlider(tr("Tourner"), num("rot", 0.0), -180.0..180.0, "°", 0, step = 1.0) { set("rot", it) }
    }
    Label(tr("Métal de ce bijou"))
    Chips(listOf("" to tr("Comme l’oreille")) + cat.metals.map { it.id to it.label }, j.optString("metal", "")) { set("metal", it.ifEmpty { null }) }
}

/** Création libre : pierres et billes posées une à une autour du trou, reliées par un fil d'or qui suit la peau. */
@Composable
private fun FreeEarPanel(m: EditorModel, cat: Catalog, j: JSONObject, at: String, onPicker: (String) -> Unit) {
    val r = m.ring; val els = j.optJSONArray("els")?.let { a -> (0 until a.length()).map { a.getJSONObject(it) } } ?: emptyList()
    fun put(list: List<JSONObject>) = m.edit(r.withJewel(at, "els", JSONArray(list)))
    fun setEl(i: Int, key: String, v: Any?) = put(els.mapIndexed { k, e -> if (k != i) e else JSONObject(e.toString()).also { if (v == null) it.remove(key) else it.put(key, v) } })
    Text(tr("Posez des pierres et des billes où vous voulez autour du trou : chacune se pose sur la peau, un fil d’or les relie. Le premier élément est sur le trou."), color = C.text2, fontSize = 12.sp)
    val ctx = LocalContext.current
    els.forEachIndexed { i, e ->
        Column(Modifier.fillMaxWidth().padding(vertical = 4.dp).clip(RoundedCornerShape(12.dp)).background(C.panel2).padding(10.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(tr("Élément {0}", i + 1), color = C.text, fontSize = 14.sp, modifier = Modifier.weight(1f))
                if (els.size > 1) Icon(Icons.Filled.Delete, tr("Retirer"), tint = C.text2, modifier = Modifier.clip(RoundedCornerShape(8.dp)).clickable { put(els.filterIndexed { k, _ -> k != i }) }.padding(4.dp))
            }
            Chips(listOf("pierre" to tr("Pierre"), "bille" to tr("Bille d’or")), e.optString("kind", "pierre")) { setEl(i, "kind", it) }
            if (e.optString("kind", "pierre") == "pierre") {
                val g = cat.gem(e.optString("gem", "diamant")); val c = cat.cut(e.optString("cut", "rond"))
                PickRow(tr("Pierre"), g.name, Thumbs.get(ctx, "gems", g.id)) { onPicker("ear:gem:$at.els.$i.gem") }
                PickRow(tr("Taille"), c.label, Thumbs.get(ctx, "cuts", c.id)) { onPicker("ear:cut:$at.els.$i.cut") }
            }
            ValueSlider(tr("Diamètre"), e.optDouble("size", 2.4), 1.0..5.0, "mm", 1, step = 0.1) { setEl(i, "size", it) }
            if (i > 0) {
                ValueSlider(tr("Vers l’arrière"), e.optDouble("x", 0.0), -12.0..12.0, "mm", 1, step = 0.1) { setEl(i, "x", it) }
                ValueSlider(tr("Vers le haut"), e.optDouble("y", 0.0), -12.0..12.0, "mm", 1, step = 0.1) { setEl(i, "y", it) }
            }
            ValueSlider(tr("Tourner"), e.optDouble("rot", 0.0), -180.0..180.0, "°", 0, step = 1.0) { setEl(i, "rot", it) }
        }
    }
    if (els.size < 12) Chip(tr("+ Pierre ou bille"), false) {
        val last = els.lastOrNull() ?: JSONObject().put("x", 0.0).put("y", 0.0)
        put(els + JSONObject().put("kind", "pierre").put("gem", last.optString("gem", "diamant")).put("cut", "rond").put("size", 1.8).put("x", last.optDouble("x", 0.0)).put("y", last.optDouble("y", 0.0) - 3.5))
    }
}

// ---------------- Étape 3 : finitions ----------------

@Composable
private fun EarFinishPanel(m: EditorModel, cat: Catalog, state: EngineState) {
    val r = m.ring
    Label(tr("Métal"))
    Chips(cat.metals.map { it.id to it.label }, r.str("metal", "jaune")) { m.edit(r.with("metal", it)) }
    Label(tr("Oreille de présentation"))
    Chips(cat.ear.skins.map { it.id to it.label }, r.ear().optString("skin", "claire")) { m.edit(r.withEar("skin", it)) }
    Toggle(tr("Voir à travers la peau"), r.ear().optBoolean("see"), tr("Montre les tiges dans l’oreille et les fermoirs derrière")) { m.edit(r.withEar("see", it)) }
    Text(tr("L’oreille sert seulement à présenter les bijoux : elle n’est ni pesée ni exportée. Tournez la vue pour voir les fermoirs derrière."), color = C.text2, fontSize = 11.sp, modifier = Modifier.padding(top = 6.dp))
    state.ear?.lines?.takeIf { it.isNotEmpty() }?.let { lines ->
        Label(tr("Les bijoux de l’oreille"))
        lines.forEach { (a, b, _) -> Column(Modifier.padding(vertical = 3.dp)) { Text(a, color = C.text, fontSize = 13.sp); Text(b, color = C.text2, fontSize = 11.5.sp) } }
    }
}

/** Ce que le moteur dit des trous : épaisseur de l'oreille, tige, anneau agrandi. */
data class EarHoleInfo(val at: String, val type: String, val skin: Double, val post: Double?, val gauge: Double, val inner: Double?, val fitted: Boolean)
data class EarInfo(val lines: List<Triple<String, String, String>>, val holes: List<EarHoleInfo>) {
    companion object {
        fun parse(o: JSONObject?): EarInfo? = o?.let { e -> EarInfo(
            lines = e.optJSONArray("lines")?.let { a -> (0 until a.length()).map { a.getJSONArray(it).let { l -> Triple(trName(l.optString(0)), trName(l.optString(1)), l.optString(2)) } } } ?: emptyList(),
            holes = e.optJSONArray("holes")?.let { a -> (0 until a.length()).map { a.getJSONObject(it).let { h ->
                EarHoleInfo(h.optString("at"), h.optString("type"), h.optDouble("skin", 0.0), if (h.isNull("post") || !h.has("post")) null else h.optDouble("post"),
                    h.optDouble("gauge", 0.0), if (h.isNull("inner") || !h.has("inner")) null else h.optDouble("inner"), h.optBoolean("fitted")) } } } ?: emptyList()) }
    }
}
