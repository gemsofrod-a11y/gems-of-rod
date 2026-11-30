package fr.gemsofrod.cad

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.media.Image
import android.media.MediaCodec
import android.media.MediaCodecInfo
import android.media.MediaFormat
import android.media.MediaMuxer
import java.io.File

/**
 * Vidéo 360° (lot 5, d'après Drakon « Render & Animation ») : les images JPEG du tour complet rendues par le
 * moteur sont encodées en H.264 dans un MP4 par l'encodeur matériel du téléphone (MediaCodec + MediaMuxer),
 * sans bibliothèque ni réseau. Format carré, prêt pour Instagram et TikTok.
 */
object VideoEncoder {
    /** Encode les images (dans l'ordre) en MP4 ; loops = nombre de tours enchaînés (une vidéo de 2 tours dure le double). */
    fun encode(frames: List<ByteArray>, w: Int, h: Int, fps: Int, out: File, loops: Int = 2) {
        val format = MediaFormat.createVideoFormat(MediaFormat.MIMETYPE_VIDEO_AVC, w, h).apply {
            setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatYUV420Flexible)
            setInteger(MediaFormat.KEY_BIT_RATE, 8_000_000)
            setInteger(MediaFormat.KEY_FRAME_RATE, fps)
            setInteger(MediaFormat.KEY_I_FRAME_INTERVAL, 1)
        }
        val codec = MediaCodec.createEncoderByType(MediaFormat.MIMETYPE_VIDEO_AVC)
        codec.configure(format, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE)
        codec.start()
        val muxer = MediaMuxer(out.path, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4)
        val info = MediaCodec.BufferInfo()
        val total = frames.size * loops
        var track = -1; var started = false; var i = 0; var inputDone = false; var outputDone = false
        val px = IntArray(w * h)
        try {
            while (!outputDone) {
                if (!inputDone) {
                    val ix = codec.dequeueInputBuffer(10_000)
                    if (ix >= 0) {
                        val pts = i * 1_000_000L / fps
                        if (i >= total) { codec.queueInputBuffer(ix, 0, 0, pts, MediaCodec.BUFFER_FLAG_END_OF_STREAM); inputDone = true }
                        else {
                            val raw = BitmapFactory.decodeByteArray(frames[i % frames.size], 0, frames[i % frames.size].size)
                            val bmp = if (raw.width == w && raw.height == h) raw else Bitmap.createScaledBitmap(raw, w, h, true)
                            bmp.getPixels(px, 0, w, 0, 0, w, h)
                            val img = codec.getInputImage(ix) ?: error("encodeur vidéo sans image d'entrée")
                            fillYuv(img, px, w, h)
                            codec.queueInputBuffer(ix, 0, w * h * 3 / 2, pts, 0)
                            i++
                        }
                    }
                }
                val ox = codec.dequeueOutputBuffer(info, 10_000)
                if (ox == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED) { track = muxer.addTrack(codec.outputFormat); muxer.start(); started = true }
                else if (ox >= 0) {
                    val buf = codec.getOutputBuffer(ox)
                    if (info.flags and MediaCodec.BUFFER_FLAG_CODEC_CONFIG != 0) info.size = 0
                    if (buf != null && info.size > 0 && started) { buf.position(info.offset); buf.limit(info.offset + info.size); muxer.writeSampleData(track, buf, info) }
                    codec.releaseOutputBuffer(ox, false)
                    if (info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM != 0) outputDone = true
                }
            }
        } finally {
            runCatching { codec.stop() }; codec.release()
            if (started) runCatching { muxer.stop() }; muxer.release()
        }
    }

    /** Pixels ARGB → YUV 4:2:0 dans les plans de l'image d'entrée de l'encodeur (pas et entrelacement lus sur chaque plan). */
    private fun fillYuv(img: Image, px: IntArray, w: Int, h: Int) {
        val (yP, uP, vP) = img.planes.let { Triple(it[0], it[1], it[2]) }
        val yB = yP.buffer; val uB = uP.buffer; val vB = vP.buffer
        for (y in 0 until h) for (x in 0 until w) {
            val c = px[y * w + x]; val r = (c shr 16) and 0xFF; val g = (c shr 8) and 0xFF; val b = c and 0xFF
            yB.put(y * yP.rowStride + x * yP.pixelStride, (((66 * r + 129 * g + 25 * b + 128) shr 8) + 16).coerceIn(0, 255).toByte())
            if (y % 2 == 0 && x % 2 == 0) {
                val u = (((-38 * r - 74 * g + 112 * b + 128) shr 8) + 128).coerceIn(0, 255).toByte()
                val v = (((112 * r - 94 * g - 18 * b + 128) shr 8) + 128).coerceIn(0, 255).toByte()
                uB.put((y / 2) * uP.rowStride + (x / 2) * uP.pixelStride, u)
                vB.put((y / 2) * vP.rowStride + (x / 2) * vP.pixelStride, v)
            }
        }
    }
}
