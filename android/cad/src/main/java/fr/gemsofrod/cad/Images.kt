package fr.gemsofrod.cad

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.net.Uri
import android.util.Base64
import org.json.JSONObject
import java.io.File
import kotlin.math.max
import kotlin.math.roundToInt

/**
 * Images choisies par Sébastien (demande du 30/11/2026, d'après Drakon) :
 *  - image à graver (logo, armoiries, dessin) : réduite à 180 px au plus, en niveaux de gris, gardée dans le
 *    projet (base64) ; le moteur la seuille et la grave comme un calque (engine/src/engrave.js) ;
 *  - photo ou croquis de référence affiché par-dessus la vue 3D pour dessiner d'après lui (un fichier par projet).
 * Rien ne quitte le téléphone.
 */
object Images {
    private fun decode(ctx: Context, uri: Uri, maxSide: Int): Bitmap? {
        val opts = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, opts) }
        if (opts.outWidth <= 0 || opts.outHeight <= 0) return null
        var sample = 1; while (max(opts.outWidth, opts.outHeight) / (sample * 2) >= maxSide) sample *= 2
        val raw = ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inSampleSize = sample }) } ?: return null
        val k = maxSide.toFloat() / max(raw.width, raw.height)
        return if (k < 1f) Bitmap.createScaledBitmap(raw, (raw.width * k).roundToInt().coerceAtLeast(1), (raw.height * k).roundToInt().coerceAtLeast(1), true) else raw
    }

    /** Image à graver : { w, h, data } (niveaux de gris, une case par pixel ; la transparence compte comme du blanc). */
    fun grayFromUri(ctx: Context, uri: Uri, maxSide: Int = 180): JSONObject? {
        val b = runCatching { decode(ctx, uri, maxSide) }.getOrNull() ?: return null
        val px = IntArray(b.width * b.height); b.getPixels(px, 0, b.width, 0, 0, b.width, b.height)
        val gray = ByteArray(px.size) { i ->
            val c = px[i]; val a = Color.alpha(c) / 255f
            val l = 0.299f * Color.red(c) + 0.587f * Color.green(c) + 0.114f * Color.blue(c)
            (l * a + 255f * (1 - a)).roundToInt().coerceIn(0, 255).toByte()
        }
        return JSONObject().put("w", b.width).put("h", b.height).put("data", Base64.encodeToString(gray, Base64.NO_WRAP))
    }

    /** Aperçu de l'image seuillée telle qu'elle sera gravée (sombre = gravé). */
    fun preview(img: JSONObject?, threshold: Int = 128, invert: Boolean = false): Bitmap? {
        img ?: return null
        val w = img.optInt("w"); val h = img.optInt("h"); if (w <= 0 || h <= 0) return null
        val g = runCatching { Base64.decode(img.optString("data"), Base64.DEFAULT) }.getOrNull() ?: return null
        if (g.size < w * h) return null
        val px = IntArray(w * h) { i -> val v = g[i].toInt() and 0xFF; val on = if (invert) v >= threshold else v < threshold; if (on) 0xFF3B2A0E.toInt() else 0xFFE2C27A.toInt() }
        return Bitmap.createBitmap(px, w, h, Bitmap.Config.ARGB_8888)
    }

    // ---- photo de référence ----
    private fun refFile(ctx: Context, projectId: String) = File(File(ctx.filesDir, "references").apply { mkdirs() }, "$projectId.jpg")
    fun saveReference(ctx: Context, projectId: String, uri: Uri): Boolean {
        val b = runCatching { decode(ctx, uri, 1600) }.getOrNull() ?: return false
        return runCatching { refFile(ctx, projectId).outputStream().use { b.compress(Bitmap.CompressFormat.JPEG, 88, it) } }.getOrDefault(false)
    }
    fun reference(ctx: Context, projectId: String): Bitmap? = refFile(ctx, projectId).takeIf { it.exists() }?.let { BitmapFactory.decodeFile(it.path) }
    fun deleteReference(ctx: Context, projectId: String) { refFile(ctx, projectId).delete() }
}
