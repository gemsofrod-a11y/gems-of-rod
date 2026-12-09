package fr.gemsofrod.cad

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

/** Une formule Studio Pro telle que Google Play la propose (prix et essai venus de Play, dans la devise de l'acheteur). */
data class ProOffer(val id: String, val title: String, val price: String, val detail: String)

/**
 * État Studio Pro, partagé par toute l'app. Rempli par Store (src/atelier : toujours Pro ;
 * src/play : Google Play Billing). Version gratuite : toutes les créations, rendu signé d'un
 * filigrane, 3 projets. Pro : exports STL/3MF/OBJ et plans PDF, rendu sans filigrane, vidéo 360°,
 * projets et bibliothèque illimités, chiffrage avec ses propres tarifs.
 */
object Pro {
    const val FREE_PROJECTS = 3
    var active by mutableStateOf(false)
    var offers by mutableStateOf<List<ProOffer>>(emptyList())
    /** Message à montrer (achat en attente, Google Play indisponible…). */
    var message by mutableStateOf<String?>(null)
    var busy by mutableStateOf(false)
}
