package com.gemsofrod.sentiers;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.WindowInsets;
import android.webkit.GeolocationPermissions;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ServiceWorkerClient;
import android.webkit.ServiceWorkerController;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Map;

/** Affiche les fichiers embarqués de docs/randonnee. Seules les cartes et les fiches passent par le réseau. */
public class MainActivity extends Activity {
    /** Adresse réservée par Google aux fichiers embarqués : elle n'existe pas sur Internet. */
    private static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/";
    private static final int FILES = 1, LOCATION = 2;
    private static final Map<String, String> TYPES = Map.ofEntries(
        Map.entry("html", "text/html"), Map.entry("css", "text/css"), Map.entry("js", "text/javascript"), Map.entry("mjs", "text/javascript"),
        Map.entry("json", "application/json"), Map.entry("webmanifest", "application/manifest+json"), Map.entry("txt", "text/plain"),
        Map.entry("svg", "image/svg+xml"), Map.entry("png", "image/png"), Map.entry("woff2", "font/woff2"));

    private static long lastCrash;
    private WebView web;
    private ValueCallback<Uri[]> chosen;
    private GeolocationPermissions.Callback locating;
    private String locatingFor;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        ServiceWorkerController.getInstance().setServiceWorkerClient(new ServiceWorkerClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebResourceRequest request) { return embedded(request.getUrl()); }
        });
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.vert));
        // Depuis Android 15, l'application passe sous les barres du système : on garde leur place, et celle du clavier.
        if (Build.VERSION.SDK_INT >= 35) root.setOnApplyWindowInsetsListener((v, all) -> {
            android.graphics.Insets i = all.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        });
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.vert));
        root.addView(web);
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setGeolocationEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true); // photos et fichiers GPX choisis par l'utilisateur
        s.setTextZoom(100);
        web.setWebViewClient(new Pages());
        web.setWebChromeClient(new Dialogs());
        web.loadUrl(HOME);
    }

    private WebResourceResponse embedded(Uri url) {
        if (!HOST.equals(url.getHost())) return null;
        String path = url.getPath() == null ? "" : url.getPath().substring(1);
        if (path.isEmpty()) path = "index.html";
        String type = TYPES.get(path.substring(path.lastIndexOf('.') + 1));
        boolean text = type != null && !type.startsWith("font/") && !type.equals("image/png");
        try {
            return new WebResourceResponse(type, text ? "utf-8" : null, 200, "OK", Map.of("Cache-Control", "no-cache"), getAssets().open(path));
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Map.of(), new ByteArrayInputStream(new byte[0]));
        }
    }

    private class Pages extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) { return embedded(request.getUrl()); }

        /** Google Maps, Wikipédia et les sites des laboratoires s'ouvrent hors de l'application. */
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (HOST.equals(url.getHost())) return false;
            if ("https".equals(url.getScheme())) try {
                startActivity(new Intent(Intent.ACTION_VIEW, url));
            } catch (ActivityNotFoundException e) { /* aucun navigateur installé */ }
            return true;
        }

        /** Mémoire insuffisante pendant une vue 3D : on relance l'écran au lieu de fermer l'application. */
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            web = null;
            ((FrameLayout) view.getParent()).removeView(view);
            view.destroy();
            // Un plantage isolé se répare en rouvrant la page ; répété, il tournerait en boucle : on le dit.
            long now = SystemClock.elapsedRealtime();
            boolean again = lastCrash > 0 && now - lastCrash < 300_000;
            lastCrash = now;
            if (!again) { recreate(); return true; }
            new AlertDialog.Builder(MainActivity.this)
                .setMessage(R.string.plantage)
                .setPositiveButton(R.string.reessayer, (d, w) -> recreate())
                .setNegativeButton(R.string.fermer, (d, w) -> finish())
                .setCancelable(false)
                .show();
            return true;
        }
    }

    private class Dialogs extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            if (chosen != null) chosen.onReceiveValue(null);
            chosen = callback;
            Intent pick = params.createIntent();
            String type = pick.getType();
            // Les téléphones ne reconnaissent pas tous le format GPX : on montre alors tous les fichiers.
            if (type == null || !type.startsWith("image/")) { pick.setType("*/*"); pick.removeExtra(Intent.EXTRA_MIME_TYPES); }
            try {
                startActivityForResult(pick, FILES);
            } catch (ActivityNotFoundException e) {
                chosen = null;
                return false;
            }
            return true;
        }

        @Override
        public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
            if (!HOST.equals(Uri.parse(origin).getHost())) { callback.invoke(origin, false, false); return; }
            if (located()) { callback.invoke(origin, true, false); return; }
            locating = callback;
            locatingFor = origin;
            requestPermissions(new String[] { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION }, LOCATION);
        }
    }

    private boolean located() {
        return checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int request, String[] permissions, int[] results) {
        if (request != LOCATION || locating == null) return;
        locating.invoke(locatingFor, located(), false);
        locating = null;
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request != FILES || chosen == null) return;
        chosen.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
        chosen = null;
    }

    /** Le bouton retour ferme d'abord ce qui est ouvert dans la page, puis met l'application en arrière-plan. */
    @Override
    public void onBackPressed() {
        if (web == null) { moveTaskToBack(true); return; }
        if (web == null) return;
        web.evaluateJavascript("!!window.sentiersRetour?.()", closed -> { if (!"true".equals(closed)) moveTaskToBack(true); });
    }

    @Override
    protected void onPause() { super.onPause(); if (web != null) web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); if (web != null) web.onResume(); }

    @Override
    protected void onDestroy() { if (web != null) web.destroy(); super.onDestroy(); }
}
