package com.bandhumahal.samiti2013;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.DownloadManager;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.Settings;
import android.webkit.CookieManager;
import android.webkit.DownloadListener;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.URLUtil;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

public class MainActivity extends Activity {

    private static final String APP_URL = "https://crimebsl23-dot.github.io/bms/";
    private static final int REQ_LOCATION = 1001;
    private static final int REQ_NOTIF = 1002;

    private WebView webView;
    private String pendingGeoOrigin;
    private GeolocationPermissions.Callback pendingGeoCallback;
    private long lastBackPress = 0L;
    private boolean pageLoadedOnce = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(0xFF0f172a);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setGeolocationEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setTextZoom(100);
        settings.setCacheMode(isNetworkAvailable() ? WebSettings.LOAD_DEFAULT : WebSettings.LOAD_CACHE_ELSE_NETWORK);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
            CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);
        }

        webView.addJavascriptInterface(new BmAndroidBridge(), "BmAndroid");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                return handleExternalUri(uri);
            }

            @Override
            @SuppressWarnings("deprecation")
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleExternalUri(Uri.parse(url));
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (url != null && url.startsWith("http")) {
                    pageLoadedOnce = true;
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame()) {
                    if (!isNetworkAvailable()) {
                        view.getSettings().setCacheMode(WebSettings.LOAD_CACHE_ONLY);
                        if (!pageLoadedOnce) {
                            showOfflineFallback();
                        }
                    }
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M &&
                        checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
                    pendingGeoOrigin = origin;
                    pendingGeoCallback = callback;
                    requestPermissions(new String[]{
                        Manifest.permission.ACCESS_FINE_LOCATION,
                        Manifest.permission.ACCESS_COARSE_LOCATION
                    }, REQ_LOCATION);
                } else {
                    callback.invoke(origin, true, false);
                }
            }
        });

        webView.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(String url, String userAgent, String contentDisposition, String mimetype, long contentLength) {
                try {
                    if (url != null && url.startsWith("http")) {
                        DownloadManager.Request req = new DownloadManager.Request(Uri.parse(url));
                        req.setMimeType(mimetype);
                        req.addRequestHeader("User-Agent", userAgent);
                        req.setTitle(URLUtil.guessFileName(url, contentDisposition, mimetype));
                        req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                        req.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS,
                                URLUtil.guessFileName(url, contentDisposition, mimetype));
                        DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
                        if (dm != null) {
                            dm.enqueue(req);
                            Toast.makeText(MainActivity.this, "ডাউনলোড শুরু হয়েছে...", Toast.LENGTH_SHORT).show();
                            return;
                        }
                    }
                    startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "ডাউনলোড করতে সমস্যা হয়েছে", Toast.LENGTH_SHORT).show();
                }
            }
        });

        handleIntentAction(getIntent());
        requestNotificationPermissionIfNeeded();
        webView.loadUrl(APP_URL);
        ApkUpdater.checkForUpdate(this, false);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIntentAction(intent);
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.getSettings().setCacheMode(isNetworkAvailable() ? WebSettings.LOAD_DEFAULT : WebSettings.LOAD_CACHE_ELSE_NETWORK);
        }
        ApkUpdater.resumePendingInstall(this);
    }

    private void handleIntentAction(Intent intent) {
        if (intent == null) return;
        String act = intent.getStringExtra("bm_action");
        if ("stop_alarm".equals(act)) {
            AlarmSoundPlayer.stop(this, -1);
        }
    }

    private void requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= 33) {
            if (checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, REQ_NOTIF);
            }
        }
    }

    @SuppressWarnings("deprecation")
    private boolean isNetworkAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            NetworkInfo ni = cm.getActiveNetworkInfo();
            return ni != null && ni.isConnected();
        } catch (Exception e) {
            return false;
        }
    }

    private boolean handleExternalUri(Uri uri) {
        if (uri == null) return false;
        String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase() : "";
        String host = uri.getHost() != null ? uri.getHost().toLowerCase() : "";

        if ("whatsapp".equals(scheme) || "tel".equals(scheme) || "mailto".equals(scheme)
                || host.contains("wa.me") || host.contains("whatsapp.com")
                || host.contains("drive.google.com") || host.contains("drive.usercontent.google.com")
                || uri.toString().toLowerCase().endsWith(".apk")
                || uri.toString().toLowerCase().endsWith(".exe")
                || (host.contains("github.com") && uri.toString().contains("/releases/"))) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (Exception ignored) {
            }
            return true;
        }
        return false;
    }

    private void showOfflineFallback() {
        String html = "<html><body style='background:#0f172a;color:#f8fafc;font-family:sans-serif;"
                + "display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;text-align:center;padding:24px;'>"
                + "<h2 style='color:#fbbf24;'>ইন্টারনেট সংযোগ নেই</h2>"
                + "<p style='color:#94a3b8;'>প্রথমবার লোড হওয়ার পর অ্যাপ অফলাইনেও খোলা যাবে। দয়া করে একবার ইন্টারনেট চালু করে চেষ্টা করুন।</p>"
                + "<button onclick=\"location.href='" + APP_URL + "'\" "
                + "style='margin-top:16px;padding:12px 24px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-size:16px;font-weight:bold;'>"
                + "আবার চেষ্টা করুন</button></body></html>";
        webView.loadDataWithBaseURL(null, html, "text/html", "UTF-8", null);
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        if (requestCode == REQ_LOCATION && pendingGeoCallback != null) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            pendingGeoCallback.invoke(pendingGeoOrigin, granted, false);
            pendingGeoCallback = null;
            pendingGeoOrigin = null;
        }
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
            return;
        }
        long now = System.currentTimeMillis();
        if (now - lastBackPress < 2000) {
            super.onBackPressed();
        } else {
            lastBackPress = now;
            Toast.makeText(this, "বের হতে আবার ব্যাক বাটন চাপুন", Toast.LENGTH_SHORT).show();
        }
    }

    private final class BmAndroidBridge {
        @JavascriptInterface
        public int getAppVersionCode() {
            return BuildConfig.VERSION_CODE;
        }

        @JavascriptInterface
        public String getAppVersionName() {
            return BuildConfig.VERSION_NAME;
        }

        @JavascriptInterface
        public void syncPrayerAlarms(String alarmsJson) {
            PrayerAlarmScheduler.syncAlarms(getApplicationContext(), alarmsJson);
        }

        @JavascriptInterface
        public void cancelAllAlarms() {
            PrayerAlarmScheduler.cancelAll(getApplicationContext());
        }

        @JavascriptInterface
        public void stopPlayingAlarm() {
            AlarmSoundPlayer.stop(getApplicationContext(), -1);
        }

        @JavascriptInterface
        public void testNativeAlarm(String kind, String title, String body, String streamUrl, double volume) {
            AzanAlarmReceiver r = new AzanAlarmReceiver();
            Intent i = new Intent(getApplicationContext(), AzanAlarmReceiver.class);
            i.setAction(AzanAlarmReceiver.ACTION_FIRE_ALARM);
            i.putExtra("reqCode", 20099);
            i.putExtra("kind", kind == null ? "azan" : kind);
            i.putExtra("title", title == null ? "আযান টেস্ট অ্যালার্ম" : title);
            i.putExtra("body", body == null ? "ব্যাকগ্রাউন্ড অ্যালার্ম সঠিকভাবে কাজ করছে।" : body);
            i.putExtra("streamUrl", streamUrl == null ? "" : streamUrl);
            i.putExtra("volume", (float) volume);
            r.onReceive(getApplicationContext(), i);
        }

        @JavascriptInterface
        public void checkForUpdate() {
            ApkUpdater.checkForUpdate(MainActivity.this, true);
        }

        @JavascriptInterface
        public void openNotificationSettings() {
            try {
                Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.parse("package:" + getPackageName()));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
            } catch (Exception ignored) {}
        }
    }
}
