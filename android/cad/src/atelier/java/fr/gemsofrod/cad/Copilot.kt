package fr.gemsofrod.cad

import android.content.Context
import com.anthropic.client.okhttp.AnthropicOkHttpClient
import com.anthropic.models.messages.MessageCreateParams
import com.anthropic.models.messages.OutputConfig
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.File

/**
 * Copilote (lot 5, d'après Drakon « Copilot ») : Sébastien décrit en français ce qu'il veut
 * (« ajoute 5 diamants de 1,5 mm sur l'épaule gauche », « passe le corps en or rose »…) et Claude
 * renvoie la création modifiée. Seule partie de l'app qui va sur internet : la description de la
 * bague (sans les images importées) part vers l'API Anthropic avec la clé API de Sébastien, payée
 * à l'usage. La clé reste sur le téléphone, hors des sauvegardes (noBackupFilesDir).
 * La modification passe par EditorModel.edit : « Annuler » la défait comme toute autre.
 */
object Copilot {
    /** Le copilote n'existe que dans la variante atelier (la version Play n'en a pas). */
    const val available = true
    private const val MODEL = "claude-opus-5-5"

    private fun keyFile(ctx: Context) = File(ctx.noBackupFilesDir, "anthropic.key")
    fun apiKey(ctx: Context): String? = keyFile(ctx).takeIf { it.exists() }?.readText()?.trim()?.ifBlank { null }
    fun saveKey(ctx: Context, key: String?) { if (key.isNullOrBlank()) keyFile(ctx).delete() else keyFile(ctx).writeText(key.trim()) }

    class Answer(val reply: String, val ring: Ring?)

    /** Description des catalogues : les seuls identifiants que le moteur connaît. */
    private fun catalogText(cat: Catalog): String = buildString {
        fun line(name: String, ids: List<String>) = appendLine("$name : ${ids.joinToString(", ")}")
        line("Tailles de pierre (cut)", cat.cuts.map { it.id })
        line("Pierres (gem)", cat.gems.map { it.id })
        line("Corps (shankStyle)", cat.shanks.map { it.id })
        line("Profils (profile)", cat.profiles.map { it.id })
        line("Sertis (setting)", cat.settings.map { it.id })
        line("Sertis d'accompagnement (accent)", cat.accents.map { it.id })
        line("Métaux (metal)", cat.metals.map { it.id })
        line("Motifs et pierres d'ornement (elements[].type)", cat.motifs.map { it.id })
        line("Motifs à graver (elements[].pattern, type gravure)", cat.engravings.map { it.id })
        line("Polices (elements[].font, type texte)", cat.fonts.map { it.id })
        line("Plateaux de chevalière (signet.shape)", cat.plateaux.map { it.id })
        line("Corps de chevalière (signet.body)", cat.bodies.map { it.id })
    }

    private const val SYSTEM = """Tu es le copilote de Studio CAO, l'application de conception de bagues de l'atelier Gems of Rod (joaillerie, France).
On te donne la création en cours en JSON et une demande en français. Tu renvoies la création modifiée.

Règles :
- Réponds UNIQUEMENT par un objet JSON : {"reply": "...", "ring": { ...la création complète modifiée... }}.
  "reply" : une ou deux phrases en français, ton chaleureux et professionnel, qui disent ce que tu as changé.
  Si la demande est impossible ou ambiguë, laisse "ring" à null et explique dans "reply" (ou pose une question).
- Ne change que ce qui est demandé ; recopie tout le reste à l'identique (clés, valeurs, ordre des éléments).
- N'utilise que les identifiants des catalogues fournis. Les valeurs "__IMAGE_n__" sont des images : recopie-les telles quelles.
- Unités : millimètres ; angles "th" en radians mesurés depuis le sommet de l'anneau (0 = dessus, positif d'un côté,
  négatif de l'autre, π = dessous) ; "z" = décalage le long du doigt ; "rot" en degrés.
- Repères du JSON : size = tour de doigt (taille FR, mm) ; center = largeur de la pierre centrale (mm) ; halo = 0, 1 ou 2 ;
  pave = pavé automatique sur les épaules (paveStone = diamètre, accentGem, accentCut) ; head.metal, sides[].metal,
  elements[].metal = métal d'une partie (absent = celui de la bague) ; mode = bague, libre ou chevaliere ;
  jewel = pendentif, jonc ou creole ; bail = bélière du pendentif {type (anneau, double, perlee, goutte, coeur, v, effilee, cannelee, pavee, ruban, coulissante), size, thick, width, taper (0,25 à 1), gap (hauteur, mm), stone (Ø des diamants de la bélière pavée)} ; innerD = diamètre intérieur (jonc, créole) ; hollow = {on, wall} évidement ;
  sides[] = chatons ajoutés {th, d, cut, gem, setting, prongs, label} ; signet = plateau de chevalière
  {shape, w, l, h, body, face (gravure, pierre, lisse), text, font, millegrain} ;
  elements[] = motifs, pierres d'ornement et gravures : {type, th, z, rot, size, gem, cut, label, metal, mirror} ;
  une pierre d'ornement isolée est un élément de type pierre-grains, pierre-clos, pierre-griffes ou pierre-etoile
  (size = diamètre) ; plusieurs pierres = plusieurs éléments avec des th différents et un label chacun ;
  gravures : {type: "gravure", pattern, on (plateau, anneau, interieur), size, engraved} ou
  {type: "texte", text, font, textSize, on, engraved} ; « graver » = engraved true ; on = "libre" : posé partout
  (projecteur : th = point de départ sur l'anneau, absent = plateau ; off = déplacement mm, rot3 = orientation en degrés) ;
  déformations : bend (−1 à 1), wave (mm) et waveN, shear (°), taper (−0,9 à 0,9).
- Collier (jewel = collier, metal = acier-dore, laiton-dore, gold-filled, acier, argent, argent-dore, jaune, rose ou gris) :
  necklace = {rows: [{type (chapelet, espacees, enfile, chaine), length (300 à 900 mm, fermoir compris), front (0,1 à 1 :
  part perlée devant), count (nombre de perles imposé, 0 = selon front ; impair = une perle au milieu ; plafonné à ce que
  la longueur contient), chain (forcat, fine, gourmette, boules), spacer, step (mm, perles espacées),
  pattern: [{gem (perle de pierre : quartz-rose, cristal, citrine, amethyste, quartz-fume, prasiolite, aigue-marine, peridot,
  grenat, cornaline, agate, agate-grise, aventurine, jade, amazonite, chrysoprase, prehnite, jaspe-rouge, jaspe-dalmatien,
  oeil-de-tigre, onyx, obsidienne, hematite, labradorite, pierre-de-lune, lapis, turquoise, malachite, rhodochrosite,
  rhodonite, perle, perle-grise, nacre, corail, ambre, verre-dore), d (Ø mm), shape (ronde, facettee, rondelle, olive,
  goutte, briolette)}]}] (1 à 4 rangs) ; swags = festons {count (0 à 9), levels (1 à 3), drop, span (0,1 à 0,9), row,
  style (chaine, mixte, perles), chain, beads, gem, d} ; dangles = pampilles {count (0 à 15), len, graded, at (centre, rang,
  festons, focal), chain, gem, d, shape} ; focal = pièce centrale {type (aucun, cabochon, breloque), gem et cut (catalogues
  des pierres et tailles), w, frame (clos, dentelle, perle, soleil, filigrane), turn (sens : 0, 90, 180 = retourné, 270), motif et size
  (breloque), row, s (mm le long du rang depuis le milieu devant), len (chaîne d'accroche, mm) ; une pièce pend toujours
  d'aplomb, aucune inclinaison} ;
  deco = petites breloques {type (aucun ou un motif), size, at (festons, rang)} ; clasp = {ext (rallonge, mm)} ; bust ;
  mode = libre (collier libre : une chaîne seule, tout posé en éléments) ; items = éléments posés un à un [{type (chaine = chaîne droite,
  pont = chaîne tendue entre deux points, perle = perle sur clou, perle-rang = perle enfilée sur le rang, grappe, gland,
  breloque, cabochon = pendentif serti, station = pierre sertie sur la chaîne, medaille, initiale, barrette, cadenas), row,
  s (mm, + à droite), ou on (numéro, à partir de 1, du pont qui porte l'élément) et t (0 à 1 le long de ce pont), len
  (chaîne d'accroche ou longueur de la chaîne droite, mm ; 0 = accroché directement), turn (sens 0/90/180/270 pour
  cabochon, breloque, barrette), mirror (doublé de l'autre côté), chain (forcat, fine, gourmette, boules, trombone), gem,
  d, shape (ronde, facettee, rondelle, olive, goutte, briolette, baroque), beads (perles sur une chaîne droite : au plus
  (len − 4) / (d + 1,5) ; sur un pont : réparties), end (aucun, perle, breloque), motif, size, cut, w, frame, n (perles
  d'une grappe, chaînettes d'un gland), tl (longueur des chaînettes du gland), stone (pierre d'une station ou d'une
  médaille), style (médaille : lisse, rebord, perle, pierre), letter et font (initiale : didot, classique, baton, anglaise,
  art-deco, gothique)} ; un pont a a et b = ses deux points, chacun {row, s} sur un rang ou {item: n} au bout de la
  chaîne droite n, et drop = sa courbure (mm sous la ligne droite)}]. Un pont doit être listé avant les éléments qui y
  sont posés ; une chaîne droite avant le pont qui part de son bout.
- Pierres sur une épaule : th entre 0,35 et 1,1 (épaule droite positive, gauche négative), espacées d'au moins
  (diamètre + 0,2 mm) / rayon du dessus de l'anneau (≈ 10 mm) radians pour qu'elles ne se touchent pas."""

    /** Remplace les images (lourdes) par des repères, pour les remettre en place au retour. */
    private fun stripImages(ring: JSONObject, images: MutableList<JSONObject>): JSONObject {
        val r = JSONObject(ring.toString()); val els = r.optJSONArray("elements") ?: return r
        for (i in 0 until els.length()) { val e = els.getJSONObject(i); e.optJSONObject("img")?.let { img -> e.put("img", "__IMAGE_${images.size}__"); images.add(img) } }
        return r
    }
    private fun restoreImages(ring: JSONObject, images: List<JSONObject>): JSONObject {
        val els = ring.optJSONArray("elements") ?: return ring
        for (i in 0 until els.length()) { val e = els.optJSONObject(i) ?: continue
            val v = e.opt("img"); if (v is String) Regex("__IMAGE_(\\d+)__").find(v)?.let { m -> images.getOrNull(m.groupValues[1].toInt())?.let { e.put("img", it) } ?: e.remove("img") } }
        return ring
    }
    private fun firstJsonObject(text: String): JSONObject? {
        val s = text.indexOf('{'); val e = text.lastIndexOf('}'); if (s < 0 || e <= s) return null
        return runCatching { JSONObject(text.substring(s, e + 1)) }.getOrNull()
    }

    /** Erreur de l'API traduite en une phrase claire (le message brut de l'API est en anglais et en JSON). */
    private fun errorText(e: Exception): String {
        val m = (e.message ?: "").lowercase()
        return when {
            "credit balance" in m || "billing" in m ->
                "Crédit API épuisé : le compte Anthropic lié à la clé n’a plus de crédit. Rechargez-le sur console.anthropic.com (Billing), puis réessayez. (L’abonnement Claude ne couvre pas l’API.)"
            "401" in m || "authentication" in m || "invalid x-api-key" in m || "invalid api key" in m ->
                "Clé API refusée : vérifiez la clé saisie (bouton « Clé API »), elle commence par sk-ant-."
            "429" in m || "rate limit" in m -> "Trop de demandes d’un coup : patientez une minute puis réessayez."
            "529" in m || "overloaded" in m || "500" in m || "503" in m -> "Le service Anthropic est surchargé pour l’instant : réessayez dans quelques minutes."
            e is java.net.UnknownHostException || "unable to resolve host" in m || "timeout" in m || "timed out" in m || "failed to connect" in m ->
                "Pas de connexion internet : le copilote a besoin du réseau."
            else -> "Copilote indisponible : ${(e.message ?: e.javaClass.simpleName).take(160)}"
        }
    }

    /** Une demande : renvoie la réponse à afficher et, si Claude a modifié la création, la nouvelle bague. */
    suspend fun ask(ctx: Context, cat: Catalog, ring: Ring, request: String): Answer = withContext(Dispatchers.IO) {
        val key = apiKey(ctx) ?: return@withContext Answer("Ajoutez d’abord votre clé API Anthropic (bouton « Clé API »).", null)
        val images = mutableListOf<JSONObject>()
        val current = stripImages(JSONObject(ring.json().toString()), images)
        val client = AnthropicOkHttpClient.builder().apiKey(key).build()
        try {
            val params = MessageCreateParams.builder()
                .model(MODEL)
                .maxTokens(16000L)
                .system(SYSTEM + "\n\nCatalogues :\n" + catalogText(cat))
                // effort bas : une retouche de bijou doit revenir vite sur le téléphone
                .outputConfig(OutputConfig.builder().effort(OutputConfig.Effort.LOW).build())
                .addUserMessage("Création en cours :\n" + current.toString() + "\n\nDemande : " + request)
                .build()
            val resp = client.messages().create(params)
            if (resp.stopReason().map { it.toString() }.orElse("").equals("refusal", ignoreCase = true))
                return@withContext Answer("Le copilote n’a pas pu traiter cette demande. Reformulez-la, ou faites la modification à la main.", null)
            val text = resp.content().mapNotNull { b -> b.text().orElse(null)?.text() }.joinToString("\n")
            val o = firstJsonObject(text) ?: return@withContext Answer(text.ifBlank { "Réponse vide du copilote." }, null)
            val reply = o.optString("reply").ifBlank { "C’est fait." }
            val newRing = o.optJSONObject("ring")?.let { Ring(restoreImages(it, images)) }
            Answer(reply, newRing)
        } catch (e: Exception) {
            Answer(errorText(e), null)
        }
    }
}
