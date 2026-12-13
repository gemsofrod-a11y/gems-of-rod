@file:OptIn(androidx.compose.material3.ExperimentalMaterial3Api::class)

package fr.gemsofrod.assistant.ui

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.foundation.background
import androidx.compose.ui.graphics.Color
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.Alignment
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import fr.gemsofrod.assistant.KeyStatus
import fr.gemsofrod.assistant.AppConfig
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.ui.unit.dp

@Composable
fun SettingsScreen(
    isSignedIn: Boolean,
    currentApiKey: String,
    onSignIn: () -> Unit,
    onSignOut: () -> Unit,
    onSaveApiKey: (apiKey: String) -> Unit,
    onBack: () -> Unit,
    currentVirusTotalKey: String = "",
    onSaveVirusTotalKey: (key: String) -> Unit = {},
    apiKeyStatus: KeyStatus? = null,
    virusTotalKeyStatus: KeyStatus? = null,
) {
    var apiKey by remember(currentApiKey) { mutableStateOf(currentApiKey) }
    var vtKey by remember(currentVirusTotalKey) { mutableStateOf(currentVirusTotalKey) }
    val keyboard = LocalSoftwareKeyboardController.current

    Scaffold(
        modifier = Modifier.background(Saphir.Background),
        containerColor = Color.Transparent,
        topBar = {
            TopAppBar(
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = Color.Transparent,
                    titleContentColor = Saphir.Ivory,
                    navigationIconContentColor = Saphir.Gold,
                ),
                title = { Text("Réglages") },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Filled.ArrowBack, contentDescription = "Retour")
                    }
                },
            )
        },
    ) { padding ->
        Column(modifier = Modifier.padding(padding).verticalScroll(rememberScrollState()).padding(16.dp)) {
            Text("Compte Gmail", style = MaterialTheme.typography.titleLarge, color = Saphir.Gold)
            Text(
                if (isSignedIn) "Connecté à Gmail." else "Pas encore connecté.",
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(top = 4.dp, bottom = 12.dp),
            )
            if (isSignedIn) {
                OutlinedButton(onClick = onSignOut) { Text("Se déconnecter") }
            } else if (!AppConfig.isGoogleConfigured) {
                Text(
                    "La connexion Google n'est pas encore configurée dans cette version de " +
                        "l'app : il faut d'abord créer l'identifiant Google (guide « Connexion " +
                        "Google » du README), puis installer la version suivante.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.error,
                )
            } else {
                Button(onClick = onSignIn) { Text("Se connecter avec Google") }
            }

            HorizontalDivider(modifier = Modifier.padding(vertical = 20.dp))

            Text("Clé API Anthropic", style = MaterialTheme.typography.titleLarge, color = Saphir.Gold)
            Text(
                "Pour discuter avec Saphir et trier les emails délicats. Sans clé, Saphir " +
                    "analyse quand même les emails (virus) et trie gratuitement publicités et " +
                    "notifications. Trouvable sur console.anthropic.com.",
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(top = 4.dp, bottom = 8.dp),
            )
            OutlinedTextField(
                value = apiKey,
                onValueChange = { apiKey = it },
                label = { Text("Clé API Anthropic") },
                modifier = Modifier.fillMaxWidth().padding(bottom = 16.dp),
                singleLine = true,
                visualTransformation = PasswordVisualTransformation(),
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
            )
            Button(onClick = { keyboard?.hide(); onSaveApiKey(apiKey) }) {
                Text("Enregistrer")
            }
            StatusLine(apiKeyStatus)

            HorizontalDivider(modifier = Modifier.padding(vertical = 20.dp))

            Text("Analyse antivirus (facultatif)", style = MaterialTheme.typography.titleLarge, color = Saphir.Gold)
            Text(
                "Chaque email avec des liens ou des pièces jointes est déjà analysé sur le " +
                    "téléphone. Avec une clé VirusTotal gratuite (virustotal.com, « API key » " +
                    "dans votre profil), Saphir demande en plus l'avis d'environ 70 antivirus. " +
                    "Seule l'empreinte des fichiers et l'adresse des liens sont envoyées, " +
                    "jamais les photos ni les documents eux-mêmes.",
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(top = 4.dp, bottom = 8.dp),
            )
            OutlinedTextField(
                value = vtKey,
                onValueChange = { vtKey = it },
                label = { Text("Clé API VirusTotal") },
                modifier = Modifier.fillMaxWidth().padding(bottom = 16.dp),
                singleLine = true,
                visualTransformation = PasswordVisualTransformation(),
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
            )
            Button(onClick = { keyboard?.hide(); onSaveVirusTotalKey(vtKey) }) {
                Text("Enregistrer")
            }
            StatusLine(virusTotalKeyStatus)
            Spacer(Modifier.height(32.dp))
        }
    }
}

/** Confirmation sous un bouton « Enregistrer » : verte si tout va bien,
 * rouge s'il faut agir, avec une petite roue pendant la vérification. */
@Composable
private fun StatusLine(status: KeyStatus?) {
    if (status == null) return
    Row(
        modifier = Modifier.padding(top = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (status.checking) {
            CircularProgressIndicator(
                modifier = Modifier.size(16.dp).padding(end = 0.dp),
                strokeWidth = 2.dp,
                color = Saphir.Gold,
            )
            Spacer(Modifier.width(10.dp))
        }
        Text(
            status.text,
            style = MaterialTheme.typography.bodyMedium,
            color = if (status.ok) Color(0xFF7FD9A2) else Saphir.Ruby,
        )
    }
}
