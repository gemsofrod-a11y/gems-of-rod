package fr.gemsofrod.encyclopedie

import android.app.Activity
import com.google.android.play.agesignals.AgeSignalsManagerFactory
import com.google.android.play.agesignals.AgeSignalsAccessRequest
import com.google.android.play.agesignals.AgeSignalsRequest
import com.google.android.play.agesignals.model.AgeSignalsStatus
import com.google.android.play.agesignals.model.ApplicableAgeFeature
import com.google.android.play.agesignals.ApplicableAgeFeaturesRequest

/**
 * Demande du signal d'âge à Google Play au lancement de l'app (API Play Age
 * Signals), pour les lois qui l'exigent du développeur à partir de 2027 :
 * Californie (AB 1043, Digital Age Assurance Act) et Brésil (ECA Digital).
 * Décision de Sébastien du 30/11/2026, après l'e-mail de Google Play.
 *
 * - On ne demande que pour les utilisateurs où Play signale un partage
 *   obligatoire (MANDATORY_SHARING) : ailleurs, aucune fenêtre n'est affichée.
 * - Le contenu de l'encyclopédie convient à tous les âges : le signal reçu
 *   n'est ni conservé, ni envoyé, ni partagé, et ne change rien dans l'app
 *   (la loi interdit de s'en servir à d'autres fins ; la fiche « Sécurité des
 *   données » reste donc inchangée).
 * - Tout échec (pas de Play Store, pas de réseau, appareil hors Play, tests)
 *   est ignoré : l'app fonctionne exactement comme avant.
 */
internal object AgeSignalsCheck {

    fun requestOnLaunch(activity: Activity) {
        runCatching {
            val manager = AgeSignalsManagerFactory.create(activity.applicationContext)
            manager.getApplicableAgeFeatures(ApplicableAgeFeaturesRequest.builder().build())
                .addOnSuccessListener { result ->
                    if (!result.features().contains(ApplicableAgeFeature.MANDATORY_SHARING)) return@addOnSuccessListener
                    if (activity.isFinishing || activity.isDestroyed) return@addOnSuccessListener
                    runCatching {
                        manager.requestAgeSignalsAccess(AgeSignalsAccessRequest.builder().setActivity(activity).build())
                            .addOnSuccessListener { access ->
                                if (access.ageSignalsStatus() == AgeSignalsStatus.SHARED) {
                                    // Signal demandé comme l'exige la loi ; la réponse n'est pas utilisée.
                                    runCatching { manager.checkAgeSignals(AgeSignalsRequest.builder().build()) }
                                }
                            }
                    }
                }
        }
    }
}
