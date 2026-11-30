plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

// Studio CAO — conception de bagues en 3D (usage atelier de Sébastien).
// Module séparé, distribué en APK (jamais sur le Play Store) : il ne participe
// pas au pipeline de release android-release.yml, scopé à :app.
// Le moteur 3D (three.js) vit dans cad/engine et s'empaquette dans
// src/main/assets/engine (npm run build) : aucun accès réseau à l'exécution.
android {
    namespace = "fr.gemsofrod.cad"
    compileSdk = 36

    defaultConfig {
        applicationId = "fr.gemsofrod.cad"
        minSdk = 26
        targetSdk = 36
        // Numéro croissant à chaque publication (workflow cad-apk.yml).
        val build = System.getenv("CAD_BUILD")?.toIntOrNull()
        versionCode = if (build != null) 100 + build else 1
        versionName = if (build != null) "1.0.$build" else "1.0.0"
    }

    // Même clé de débogage fixe que :gestion (APK direct, jamais Play Store) :
    // les mises à jour s'installent par-dessus sans désinstaller.
    signingConfigs {
        getByName("debug") {
            storeFile = file("debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        compose = true
    }

    // Le moteur (.js, .wasm) et les vignettes ne doivent pas être compressés
    // différemment : la WebView les lit tels quels.
    androidResources {
        noCompress += listOf("wasm")
    }

    // SDK Anthropic (Jackson, OkHttp) : fichiers de licence en double dans META-INF
    packaging {
        resources.excludes += listOf("META-INF/DEPENDENCIES", "META-INF/LICENSE*", "META-INF/NOTICE*", "META-INF/*.kotlin_module", "META-INF/versions/9/previous-compilation-data.bin")
    }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2024.10.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-extended")
    implementation("androidx.activity:activity-compose:1.9.1")
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.webkit:webkit:1.11.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")
    // Copilote (lot 5) : SDK officiel d'Anthropic, seule partie de l'app qui va sur internet
    implementation("com.anthropic:anthropic-java:3.3.0")

    debugImplementation("androidx.compose.ui:ui-tooling")

    testImplementation("junit:junit:4.13.2")
    // org.json n'existe qu'en bouchon dans android.jar : vraie implémentation pour les tests JVM.
    testImplementation("org.json:json:20240303")
}
