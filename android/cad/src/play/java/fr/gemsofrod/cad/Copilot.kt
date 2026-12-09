package fr.gemsofrod.cad

import android.content.Context

/**
 * Version Play Store : pas de copilote (il appelle l'API Anthropic avec la clé de Sébastien).
 * Même forme que celui de la variante atelier pour que l'éditeur compile à l'identique ;
 * le bouton ✦ est masqué (available = false).
 */
object Copilot {
    const val available = false
    fun apiKey(ctx: Context): String? = null
    fun saveKey(ctx: Context, key: String?) {}
    class Answer(val reply: String, val ring: Ring?)
    suspend fun ask(ctx: Context, cat: Catalog, ring: Ring, request: String): Answer =
        Answer("Le copilote n’est pas disponible dans cette version.", null)
}
