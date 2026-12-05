package fr.gemsofrod.cad.ui

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Redo
import androidx.compose.material.icons.automirrored.filled.Undo
import androidx.compose.material.icons.filled.DeleteSweep
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Fill
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.positionChange
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.json.JSONArray
import org.json.JSONObject

/**
 * Mode Dessin à plat (demande de Sébastien, 01/12/2026 : « dessiner au stylet et créer le métal d'après mes tracés »).
 * Feuille quadrillée au millimètre ; chaque trait devient un fil de métal (rond ou plat), une forme fermée peut devenir
 * une plaque ; symétrie gauche ↔ droite. « Créer le métal » enregistre le dessin dans la création (cfg.drawing), le
 * moteur le construit (engine/src/draw.js) et l'atelier enchaîne : attache (bélière, tige de puce, broche), puis décor.
 */
private class Trace(val pts: List<Offset>, val w: Float, val fill: Boolean)

@Composable
fun DrawScreen(m: EditorModel, onDone: () -> Unit) {
    val d0 = m.ring.json().optJSONObject("drawing") ?: JSONObject()
    val traces = remember {
        mutableStateListOf<Trace>().apply {
            val a = d0.optJSONArray("strokes") ?: JSONArray()
            for (i in 0 until a.length()) { val s = a.getJSONObject(i); val p = s.getJSONArray("pts")
                add(Trace((0 until p.length()).map { j -> p.getJSONArray(j).let { Offset(it.getDouble(0).toFloat(), it.getDouble(1).toFloat()) } }, s.optDouble("w", 1.0).toFloat(), s.optBoolean("fill"))) }
        }
    }
    val undone = remember { mutableStateListOf<Trace>() }
    var w by remember { mutableStateOf(d0.optDouble("w", 1.0).toFloat()) }
    var fill by remember { mutableStateOf(false) }
    var mirror by remember { mutableStateOf(d0.optBoolean("mirror")) }
    var profile by remember { mutableStateOf(d0.optString("profile", "rond")) }
    var thick by remember { mutableStateOf(d0.optDouble("thick", 1.0)) }
    var span by remember { mutableStateOf(d0.optDouble("span", 30.0).toFloat()) }   // largeur de la feuille (mm)
    var current by remember { mutableStateOf<List<Offset>>(emptyList()) }

    fun save() {
        val strokes = JSONArray(); traces.forEach { t ->
            strokes.put(JSONObject().put("w", t.w.toDouble()).put("fill", t.fill).put("pts", JSONArray(t.pts.map { JSONArray(listOf(round2(it.x), round2(it.y))) })))
        }
        val d = JSONObject(d0.toString()).put("strokes", strokes).put("w", w.toDouble()).put("mirror", mirror).put("profile", profile).put("thick", thick).put("span", span.toDouble())
        if (!d.has("use")) d.put("use", "pendentif")
        m.edit(m.ring.with("drawing", d))
    }

    Column(Modifier.fillMaxSize().background(C.bg)) {
        TopBar("Dessin", "${traces.size} trait(s) · feuille de ${span.toInt()} mm", onBack = { save(); onDone() }) {
            Row {
                IconBox(Icons.AutoMirrored.Filled.Undo, "Annuler", traces.isNotEmpty()) { undone.add(traces.removeAt(traces.size - 1)) }
                IconBox(Icons.AutoMirrored.Filled.Redo, "Rétablir", undone.isNotEmpty()) { traces.add(undone.removeAt(undone.size - 1)) }
                IconBox(Icons.Filled.DeleteSweep, "Tout effacer", traces.isNotEmpty()) { undone.clear(); undone.addAll(traces.reversed()); traces.clear() }
            }
        }
        // ---- feuille ----
        Box(Modifier.fillMaxWidth().padding(horizontal = 12.dp).aspectRatio(1f).clip(RoundedCornerShape(14.dp)).background(Color(0xFFF4EFE4))
            .pointerInput(span, w, fill) {
                val mmPerPx = { span / size.width }
                fun mm(o: Offset) = Offset((o.x - size.width / 2f) * mmPerPx(), (o.y - size.height / 2f) * mmPerPx())
                awaitEachGesture {
                    val d = awaitFirstDown(); d.consume()
                    val pts = mutableListOf(mm(d.position)); current = pts.toList()
                    while (true) {
                        val ev = awaitPointerEvent(); val c = ev.changes.firstOrNull { it.id == d.id } ?: break
                        if (!c.pressed) break
                        if (c.positionChange() != Offset.Zero) { c.consume(); val p = mm(c.position); if ((p - pts.last()).getDistance() > 0.08f) { pts.add(p); current = pts.toList() } }
                    }
                    if (pts.size >= 2) { traces.add(Trace(pts.toList(), w, fill)); undone.clear() }
                    current = emptyList()
                }
            }) {
            Canvas(Modifier.fillMaxSize()) {
                val k = size.width / span
                fun px(p: Offset) = Offset(size.width / 2f + p.x * k, size.height / 2f + p.y * k)
                // quadrillage : 1 mm fin, 5 mm marqué, axe de symétrie au centre
                val n = (span / 2).toInt() + 1
                for (i in -n..n) {
                    val major = i % 5 == 0; val col = if (major) Color(0x33201A10) else Color(0x14201A10)
                    drawLine(col, Offset(size.width / 2f + i * k, 0f), Offset(size.width / 2f + i * k, size.height), if (major) 1.4f else 0.8f)
                    drawLine(col, Offset(0f, size.height / 2f + i * k), Offset(size.width, size.height / 2f + i * k), if (major) 1.4f else 0.8f)
                }
                if (mirror) drawLine(Color(0xFFB8913A), Offset(size.width / 2f, 0f), Offset(size.width / 2f, size.height), 2f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(14f, 10f)))
                fun drawTrace(pts: List<Offset>, tw: Float, tf: Boolean, ghost: Boolean) {
                    if (pts.size < 2) return
                    val path = Path().apply { moveTo(px(pts[0]).x, px(pts[0]).y); pts.drop(1).forEach { lineTo(px(it).x, px(it).y) }; if (tf) close() }
                    val metal = if (ghost) Color(0x88B8913A) else Color(0xFFB8913A)
                    if (tf) drawPath(path, metal.copy(alpha = if (ghost) 0.25f else 0.45f), style = Fill)
                    drawPath(path, metal, style = Stroke(tw * k, cap = StrokeCap.Round, join = StrokeJoin.Round))
                }
                traces.forEach { t -> drawTrace(t.pts, t.w, t.fill, false); if (mirror) drawTrace(t.pts.map { Offset(-it.x, it.y) }, t.w, t.fill, true) }
                drawTrace(current, w, fill, false); if (mirror) drawTrace(current.map { Offset(-it.x, it.y) }, w, fill, true)
            }
        }
        // ---- réglages ----
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 18.dp, vertical = 10.dp)) {
            Text("Dessinez au stylet ou au doigt : chaque trait devient un fil de métal. Une forme fermée peut devenir une plaque pleine (« Remplir »).", color = C.text2, fontSize = 12.sp)
            Label("Taille de la feuille"); Chips(listOf("15" to "15 mm", "20" to "20 mm", "30" to "30 mm", "45" to "45 mm", "60" to "60 mm"), span.toInt().toString()) { span = it.toFloat() }
            ValueSlider("Épaisseur du trait", w.toDouble(), 0.5..3.0, "mm", step = 0.05) { w = it.toFloat() }
            Toggle("Remplir la forme (plaque)", fill, "Pour le prochain trait : une forme fermée devient une plaque de métal") { fill = it }
            Toggle("Symétrie gauche ↔ droite", mirror, "Chaque trait est recopié en miroir de l’autre côté de l’axe doré") { mirror = it }
            Label("Profil du fil"); Chips(listOf("rond" to "Rond (fil)", "plat" to "Plat (découpé)"), profile) { profile = it }
            ValueSlider(if (profile == "plat") "Épaisseur du métal" else "Épaisseur des plaques", thick, 0.5..3.0, "mm", step = 0.05) { thick = it }
            Gap(10)
            GoldButton("Créer le métal", enabled = traces.isNotEmpty()) { save(); onDone() }
        }
    }
}

private fun round2(v: Float) = Math.round(v * 100) / 100.0

@Composable
private fun IconBox(icon: androidx.compose.ui.graphics.vector.ImageVector, label: String, enabled: Boolean, onClick: () -> Unit) {
    Box(Modifier.size(40.dp).clip(CircleShape).clickable(enabled = enabled, onClick = onClick), contentAlignment = Alignment.Center) {
        Icon(icon, label, tint = if (enabled) Color(0xFFCFCAC0) else Color(0xFF55524C))
    }
}

/** Atelier d'un dessin à plat, étape 1 : retoucher le dessin et le métal des fils. */
@Composable
internal fun DrawingPanel(m: EditorModel, onRedraw: () -> Unit) {
    val d = m.ring.json().optJSONObject("drawing") ?: JSONObject()
    fun set(key: String, v: Any?) = m.edit(m.ring.with("drawing", JSONObject(d.toString()).put(key, v)))
    Text("${d.optJSONArray("strokes")?.length() ?: 0} trait(s). Les traits qui ne se touchent pas apparaissent en rouge : ils doivent se croiser pour former une seule pièce.", color = C.text2, fontSize = 12.sp)
    Gap(8); GoldButton("Modifier le dessin", onClick = onRedraw)
    Label("Profil du fil"); Chips(listOf("rond" to "Rond (fil)", "plat" to "Plat (découpé)"), d.optString("profile", "rond")) { set("profile", it) }
    ValueSlider("Épaisseur", d.optDouble("thick", 1.0), 0.5..3.0, "mm", step = 0.05) { set("thick", it) }
    Toggle("Symétrie gauche ↔ droite", d.optBoolean("mirror"), null) { set("mirror", it) }
}

/** Étape 2 : ce que devient le dessin — pendentif (bélière), puce, broche ou motif seul. */
@Composable
internal fun AttachPanel(m: EditorModel) {
    val d = m.ring.json().optJSONObject("drawing") ?: JSONObject(); val use = d.optString("use", "pendentif")
    Label("Le dessin devient")
    Chips(listOf("pendentif" to "Pendentif", "puce" to "Boucle (puce)", "broche" to "Broche", "aucune" to "Motif seul"), use) { m.edit(m.ring.with("drawing", JSONObject(d.toString()).put("use", it))) }
    when (use) {
        "pendentif" -> { Gap(6); BailPanel(m) }
        "puce" -> Text("Tige Ø 0,8 × 11 mm sur une pastille soudée au dos ; la poussette est un apprêt du commerce. Une paire : poids et chiffrage à doubler.", color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(top = 6.dp))
        "broche" -> Text("Barrette au dos : deux pastilles soudées et l’épingle. Le fermoir est un apprêt du commerce.", color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(top = 6.dp))
        else -> Text("Le dessin reste un motif seul (à souder sur une autre pièce, ou à imprimer tel quel).", color = C.text2, fontSize = 12.sp, modifier = Modifier.padding(top = 6.dp))
    }
}
