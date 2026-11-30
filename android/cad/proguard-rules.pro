# Méthodes appelées depuis le moteur 3D (JavaScript) par addJavascriptInterface :
# R8 ne les voit pas appelées et les retirerait.
-keepclassmembers class fr.gemsofrod.cad.EngineBridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface

# Copilote (lot 5) : SDK Anthropic. Jackson sérialise par réflexion : on garde les classes du SDK et de Jackson.
-keep class com.anthropic.** { *; }
-keep class com.fasterxml.jackson.** { *; }
-keepattributes Signature, *Annotation*, InnerClasses, EnclosingMethod
-dontwarn com.anthropic.**
-dontwarn com.fasterxml.jackson.**
-dontwarn org.slf4j.**
-dontwarn java.beans.**
-dontwarn javax.annotation.**
-dontwarn kotlin.reflect.jvm.internal.**

# SDK Anthropic (copilote) : dépendances optionnelles non utilisées sur Android
-dontwarn com.google.auto.value.**
-dontwarn java.lang.reflect.AnnotatedType
-dontwarn java.lang.reflect.AnnotatedParameterizedType
-dontwarn io.opentelemetry.**
-dontwarn com.github.victools.jsonschema.**
