package fr.gemsofrod.cad.ui

import android.app.Activity
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import fr.gemsofrod.cad.Pro
import fr.gemsofrod.cad.Store
import fr.gemsofrod.cad.Tariffs

/** Ce que débloque Studio Pro (même liste sur l'écran d'offre et dans la fiche Play Store). */
private val PRO_FEATURES = listOf(
    "Création libre et mode Dessin (formes, points pour courber)",
    "Tout le catalogue : plus de 70 pierres, 32 tailles, 19 corps, 12 sertis, plus de 70 motifs et 45 gravures",
    "Tous les modèles de bagues",
    "Exports pour l’impression 3D : STL, 3MF et OBJ",
    "Plans PDF cotés et nomenclature",
    "Rendus sans filigrane et vidéo 360°",
    "Projets et bibliothèque illimités",
    "Chiffrage avec vos propres tarifs",
)

/**
 * Écran Studio Pro : pourquoi (la fonction demandée), les formules venues de Google Play,
 * « Restaurer mes achats », gestion de l'abonnement et mentions obligatoires.
 */
@Composable
fun ProScreen(reason: String?, onBack: () -> Unit) {
    val ctx = LocalContext.current
    LaunchedEffect(Unit) { Pro.message = null }
    Column(Modifier.fillMaxSize().background(C.bg)) {
        TopBar("Studio Pro", if (Pro.active) "Actif sur ce compte" else "Version gratuite", onBack)
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 18.dp)) {
            if (reason != null && !Pro.active) Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).background(C.panel2).padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Filled.Lock, null, tint = C.gold); HGap(10); Text("$reason fait partie de Studio Pro.", color = C.text, fontSize = 13.5.sp)
            }
            Text("Essayez gratuitement. Passez à Pro pour tout créer et fabriquer.", style = TitleStyle.copy(fontSize = 22.sp), modifier = Modifier.padding(top = 14.dp))
            Gap(10)
            PRO_FEATURES.forEach { f ->
                Row(Modifier.padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) { Icon(Icons.Filled.Check, null, tint = C.gold2); HGap(8); Text(f, color = C.text, fontSize = 14.sp) }
            }
            Text("Gratuit : bagues, chevalières, pendentifs, boucles d’oreilles, bracelets et colliers, ${fr.gemsofrod.cad.Free.templates.size} modèles, une sélection de pierres, tailles, corps et sertis, rapport technique, rendus avec filigrane, ${Pro.FREE_PROJECTS} projets.", color = C.text2, fontSize = 12.5.sp, modifier = Modifier.padding(top = 8.dp))
            Gap(16)
            if (Pro.active) {
                Text("Merci ! Studio Pro est actif.", color = C.ok, fontWeight = FontWeight.SemiBold)
                if (Store.PAID) { Gap(10); GoldButton("Gérer mon abonnement (Google Play)") { Store.manage(ctx) } }
            } else if (Pro.offers.isEmpty()) {
                Text(Pro.message ?: "Chargement des formules depuis Google Play…", color = C.text2, fontSize = 13.sp)
            } else {
                Pro.offers.forEach { o ->
                    Column(Modifier.padding(bottom = 10.dp).fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(C.panel)
                        .border(1.dp, if (o.id == "annuel") C.gold else C.line, RoundedCornerShape(14.dp))
                        .clickable { (ctx as? Activity)?.let { Store.buy(it, o.id) } }.padding(14.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(o.title, color = C.text, fontWeight = FontWeight.SemiBold, fontSize = 16.sp, modifier = Modifier.weight(1f))
                            if (o.id == "annuel") Text("LE PLUS CHOISI", color = C.gold, fontSize = 10.sp, letterSpacing = 1.5.sp)
                        }
                        Text(o.price, fontFamily = Serif, color = C.gold2, fontSize = 22.sp)
                        Text(o.detail, color = C.text2, fontSize = 12.sp)
                    }
                }
            }
            Pro.message?.let { if (Pro.offers.isNotEmpty() || Pro.active) Text(it, color = C.text2, fontSize = 12.5.sp, modifier = Modifier.padding(top = 6.dp)) }
            if (Store.PAID || !Pro.active) {
                Text(if (Pro.busy) "Recherche de vos achats…" else "Restaurer mes achats", color = C.gold2, fontSize = 14.sp,
                    modifier = Modifier.clickable(enabled = !Pro.busy) { Store.restore() }.padding(vertical = 12.dp))
                Text("Paiement par votre compte Google Play. Les abonnements se renouvellent automatiquement à la fin de chaque période, "
                    + "sauf résiliation au moins 24 h avant, depuis Google Play → Paiements et abonnements. L’essai gratuit, s’il est proposé, "
                    + "est converti en abonnement payant à son terme sauf résiliation avant. L’achat à vie est un paiement unique. "
                    + "Vos créations restent sur votre téléphone, même sans Studio Pro.", color = C.text2, fontSize = 11.sp, lineHeight = 15.sp)
            }
            Gap(24)
        }
    }
}

/** Petite mention sous une fonction Pro verrouillée (bouton d'export, vidéo…). */
@Composable
fun ProBadge(modifier: Modifier = Modifier) =
    Row(modifier.padding(top = 4.dp), verticalAlignment = Alignment.CenterVertically) {
        Icon(Icons.Filled.Lock, null, tint = C.gold, modifier = Modifier.padding(end = 4.dp)); Text("Studio Pro", color = C.gold, fontSize = 11.5.sp)
    }

/**
 * Mes tarifs : prix des métaux et du serti, acompte et validité des devis, utilisés par le chiffrage
 * indicatif du rapport technique. Un champ vide = « à chiffrer ».
 */
@Composable
fun TariffsScreen(initial: Tariffs, onSave: (Tariffs) -> Unit, onBack: () -> Unit) {
    var t by remember { mutableStateOf(initial) }
    fun parse(s: String) = s.trim().replace(',', '.').replace(" ", "").toDoubleOrNull()
    @Composable fun Num(label: String, v: Double?, unit: String, set: (Double?) -> Unit) {
        var txt by remember { mutableStateOf(v?.let { fmt(it) } ?: "") }
        OutlinedTextField(txt, { txt = it; set(parse(it)) }, label = { Text("$label ($unit)") }, singleLine = true, placeholder = { Text("à chiffrer") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), modifier = Modifier.fillMaxWidth().padding(bottom = 6.dp))
    }
    Column(Modifier.fillMaxSize().background(C.bg)) {
        TopBar("Mes tarifs", "Utilisés par le chiffrage du rapport", onBack)
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 18.dp)) {
            Text("Vos prix restent sur ce téléphone. Laissez un champ vide pour qu’il apparaisse « à chiffrer ».", color = C.text2, fontSize = 12.5.sp)
            Label("Métaux (prix de revient au gramme)")
            Num("Or 18 ct", t.gold18, "€/g") { t = t.copy(gold18 = it) }
            Text("Les ors 14 ct et 9 ct s’en déduisent selon leur titre (585 ‰ et 375 ‰).", color = C.text2, fontSize = 11.5.sp, modifier = Modifier.padding(bottom = 6.dp))
            Num("Platine", t.platine, "€/g") { t = t.copy(platine = it) }
            Num("Palladium", t.palladium, "€/g") { t = t.copy(palladium = it) }
            Num("Argent 925", t.argent, "€/g") { t = t.copy(argent = it) }
            Label("Serti de la pierre centrale")
            Num("Griffes, pierre de moins de 5 mm", t.prongSmall, "€") { t = t.copy(prongSmall = it) }
            Num("Griffes, 5 à 10 mm", t.prongMid, "€") { t = t.copy(prongMid = it) }
            Num("Griffes, plus de 10 mm", t.prongLarge, "€") { t = t.copy(prongLarge = it) }
            Num("Clos, moins de 8 mm", t.bezelSmall, "€") { t = t.copy(bezelSmall = it) }
            Num("Clos, 8 mm et plus", t.bezelLarge, "€") { t = t.copy(bezelLarge = it) }
            Label("Pierres")
            Text("Au carat, d’après le poids équivalent diamant calculé sur le diamètre de chaque pierre.", color = C.text2, fontSize = 11.5.sp, modifier = Modifier.padding(bottom = 6.dp))
            Num("Pierre centrale", t.centerPerCt, "€/ct") { t = t.copy(centerPerCt = it) }
            Num("Pierres d’accompagnement", t.accentPerCt, "€/ct") { t = t.copy(accentPerCt = it) }
            Num("Serti d’une pierre d’accompagnement", t.accentSetting, "€ la pierre") { t = t.copy(accentSetting = it) }
            Label("Colliers")
            Num("Perle de pierre", t.bead, "€ la perle") { t = t.copy(bead = it) }
            Num("Montage d’un collier (clous, anneaux, fermoir)", t.neckMounting, "€") { t = t.copy(neckMounting = it) }
            Label("Main d’œuvre")
            Num("Impression, fonte et polissage (forfait)", t.labour, "€") { t = t.copy(labour = it) }
            Label("Conditions des devis")
            Num("Acompte à la commande", t.depositPercent.toDouble(), "%") { t = t.copy(depositPercent = it?.toInt()?.coerceIn(0, 100) ?: 0) }
            Num("Validité d’un devis", t.validityDays.toDouble(), "jours") { t = t.copy(validityDays = it?.toInt()?.coerceIn(1, 365) ?: 15) }
            var date by remember { mutableStateOf(t.date) }
            OutlinedTextField(date, { date = it; t = t.copy(date = it.trim()) }, label = { Text("Date du relevé des cours (facultatif)") }, singleLine = true, modifier = Modifier.fillMaxWidth())
            Gap(16)
            GoldButton("Enregistrer mes tarifs") { onSave(t) }
            Gap(24)
        }
    }
}
