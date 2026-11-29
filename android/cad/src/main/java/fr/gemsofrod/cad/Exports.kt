package fr.gemsofrod.cad

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.graphics.BitmapFactory
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Typeface
import android.graphics.pdf.PdfDocument
import androidx.core.content.FileProvider
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/** Fichiers produits par l'app : écrits dans le cache puis partagés (FileProvider) ou enregistrés (Storage Access Framework). */
object Exports {
    fun file(ctx: Context, name: String): File = File(ctx.cacheDir, "exports").apply { mkdirs() }.let { File(it, name) }

    fun safeName(p: Project, ext: String): String =
        (listOf(p.name, p.client).filter { it.isNotBlank() }.joinToString("-").lowercase(Locale.FRANCE)
            .replace(Regex("[^a-z0-9àâäéèêëîïôöùûüç]+"), "-").trim('-').ifEmpty { "bague" }) + ".$ext"

    fun share(ctx: Context, f: File, mime: String, title: String) {
        val uri = FileProvider.getUriForFile(ctx, ctx.packageName + ".files", f)
        val send = Intent(Intent.ACTION_SEND).setType(mime).putExtra(Intent.EXTRA_STREAM, uri).putExtra(Intent.EXTRA_SUBJECT, title).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        ctx.startActivity(Intent.createChooser(send, title).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }

    fun copy(ctx: Context, text: String) {
        (ctx.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager).setPrimaryClip(ClipData.newPlainText("Studio CAO", text))
    }

    /**
     * Fiche atelier A4 paysage : les trois vues orthogonales cotées et un cartouche
     * (projet, cliente, pierre, métal, tour de doigt, date).
     */
    fun sheetPdf(ctx: Context, p: Project, catalog: Catalog, views: List<OrthoView>): File {
        val doc = PdfDocument(); val page = doc.startPage(PdfDocument.PageInfo.Builder(842, 595, 1).create()); val c = page.canvas
        val ink = Paint().apply { color = Color.rgb(27, 29, 33); isAntiAlias = true; textSize = 11f }
        val gold = Paint(ink).apply { color = Color.rgb(143, 106, 36) }
        val dim = Paint().apply { color = Color.rgb(155, 111, 34); strokeWidth = 1f; isAntiAlias = true }
        val dimText = Paint(ink).apply { color = Color.rgb(122, 84, 20); textSize = 9.5f; typeface = Typeface.DEFAULT_BOLD; textAlign = Paint.Align.CENTER }
        c.drawColor(Color.WHITE)
        gold.textSize = 9f; gold.letterSpacing = 0.2f; c.drawText("GEMS OF ROD · STUDIO CAO", 36f, 40f, gold)
        ink.textSize = 20f; ink.typeface = Typeface.SERIF; c.drawText(p.name + if (p.client.isNotBlank()) " — ${p.client}" else "", 36f, 64f, ink)
        val r = p.ring; ink.textSize = 10.5f; ink.typeface = Typeface.DEFAULT
        val info = listOf(
            (if (r.mode == "bague") "Pierre" to "${catalog.gem(r.str("gem", "diamant")).name}, ${catalog.cut(r.str("cut", "rond")).label.lowercase()} ${fmtFr(r.num("center", 6.5))} mm"
            else "Pièce" to catalog.summary(r)),
            (if (r.mode == "bague") "Serti" to catalog.label(catalog.settings, r.str("setting", "griffes")) else "Éléments" to "${r.elements.size} motif(s) · ${r.sides.size} chaton(s) ajouté(s)"), "Corps" to "${catalog.label(catalog.shanks, r.str("shankStyle", "fendu"))} · ${catalog.label(catalog.profiles, r.str("profile", "confort")).lowercase()}",
            "Métal" to catalog.metal(r.str("metal", "jaune")).label, "Tour de doigt" to "${fmtFr(r.num("size", 54.0), 1)} (Ø ${fmtFr(RingSizes.diameterMm(r.num("size", 54.0)))} mm · US ${RingSizes.usLabel(r.num("size", 54.0))})",
            "Date" to SimpleDateFormat("d MMMM yyyy", Locale.FRANCE).format(Date()),
        )
        info.forEachIndexed { i, (a, b) -> val x = 36f + (i % 3) * 260f; val y = 88f + (i / 3) * 16f; gold.textSize = 8.5f; gold.letterSpacing = 0.05f; c.drawText(a.uppercase(), x, y, gold); c.drawText(b, x + 74f, y, ink) }
        val top = 130f; val w = 250f; val gap = 20f
        views.take(3).forEachIndexed { i, v ->
            val bmp = BitmapFactory.decodeByteArray(v.png, 0, v.png.size); val x = 36f + i * (w + gap); val h = w * v.h / v.w; val k = w / v.w
            c.drawBitmap(bmp, null, RectF(x, top, x + w, top + h), null)
            v.dims.forEach { d ->
                val ax = x + d.ax * k; val ay = top + d.ay * k; val bx = x + d.bx * k; val by = top + d.by * k
                c.drawLine(ax, ay, bx, by, dim)
                if (d.vertical) { c.drawLine(ax - 4, ay, ax + 4, ay, dim); c.drawLine(bx - 4, by, bx + 4, by, dim); c.save(); c.rotate(-90f, ax + 11, (ay + by) / 2); c.drawText(d.text, ax + 11, (ay + by) / 2, dimText); c.restore() }
                else { c.drawLine(ax, ay - 4, ax, ay + 4, dim); c.drawLine(bx, by - 4, bx, by + 4, dim); c.drawText(d.text, (ax + bx) / 2, ay - 5, dimText) }
            }
            gold.textSize = 8.5f; c.drawText(v.name, x + 6, top + 14, gold)
        }
        ink.textSize = 8.5f; ink.color = Color.rgb(93, 97, 105)
        c.drawText("Cotes en millimètres, mesurées sur le modèle 3D. Document de travail interne — à vérifier sur pièce avant fabrication.", 36f, 572f, ink)
        doc.finishPage(page)
        val f = file(ctx, safeName(p, "pdf")); f.outputStream().use { doc.writeTo(it) }; doc.close()
        return f
    }

    private fun fmtFr(v: Double, d: Int = 2) = String.format(Locale.FRANCE, "%.${d}f", v)
}
