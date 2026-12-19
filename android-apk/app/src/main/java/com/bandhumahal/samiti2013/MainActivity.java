package com.bandhumahal.samiti2013;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.DownloadManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.webkit.CookieManager;
import android.webkit.DownloadListener;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.MimeTypeMap;
import android.webkit.URLUtil;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends Activity {

    private static final String APP_URL = "https://crimebsl23-dot.github.io/bms/";
    private static final String DL_CHANNEL_ID = "bm_downloads_ch";
    private static final int REQ_LOCATION = 1001;
    private static final int REQ_NOTIF = 1002;
    private static final int REQ_STORAGE = 1003;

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
                    if (url == null || url.isEmpty()) return;
                    if (url.startsWith("data:")) {
                        String name = sanitizeFileName(URLUtil.guessFileName(url, contentDisposition, mimetype), mimetype);
                        saveDataUrlToDownloads(url, name, mimetype);
                        return;
                    }
                    if (url.startsWith("blob:")) {
                        String safeName = sanitizeFileName(URLUtil.guessFileName("download", contentDisposition, mimetype), mimetype);
                        String safeMime = (mimetype == null || mimetype.isEmpty()) ? "application/octet-stream" : mimetype;
                        String js = "(function(){try{"
                                + "fetch(" + org.json.JSONObject.quote(url) + ")"
                                + ".then(function(r){return r.blob();})"
                                + ".then(function(b){var fr=new FileReader();fr.onloadend=function(){"
                                + "var res=fr.result||'';"
                                + "window.BmAndroid.saveBase64File(res," + org.json.JSONObject.quote(safeName) + ",b.type||" + org.json.JSONObject.quote(safeMime) + ");"
                                + "};fr.readAsDataURL(b);})"
                                + ".catch(function(){window.BmAndroid.notifyDownloadError();});"
                                + "}catch(e){window.BmAndroid.notifyDownloadError();}})();";
                        webView.evaluateJavascript(js, null);
                        return;
                    }
                    if (url.startsWith("http")) {
                        DownloadManager.Request req = new DownloadManager.Request(Uri.parse(url));
                        req.setMimeType(mimetype);
                        req.addRequestHeader("User-Agent", userAgent);
                        String fileName = sanitizeFileName(URLUtil.guessFileName(url, contentDisposition, mimetype), mimetype);
                        req.setTitle(fileName);
                        req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                        req.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName);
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
        } else if (requestCode == REQ_STORAGE) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED && pendingBase64Data != null) {
                saveDataUrlToDownloads(pendingBase64Data, pendingFileName, pendingMimeType);
            } else {
                Toast.makeText(this, "ফাইল সেভ করতে স্টোরেজ অনুমতি প্রয়োজন", Toast.LENGTH_SHORT).show();
            }
            pendingBase64Data = null;
            pendingFileName = null;
            pendingMimeType = null;
        }
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
    }

    private String pendingBase64Data;
    private String pendingFileName;
    private String pendingMimeType;

    private String sanitizeFileName(String rawName, String mimeType) {
        String name = rawName == null ? "" : rawName.trim();
        name = name.replaceAll("[\\\\/:*?\"<>|\\r\\n]+", "_");
        if (name.isEmpty() || "download".equalsIgnoreCase(name) || "downloadfile.bin".equalsIgnoreCase(name)) {
            String ext = "";
            if (mimeType != null && !mimeType.isEmpty()) {
                String guess = MimeTypeMap.getSingleton().getExtensionFromMimeType(mimeType.toLowerCase());
                if (guess != null && !guess.isEmpty()) ext = "." + guess;
                else if (mimeType.contains("pdf")) ext = ".pdf";
                else if (mimeType.contains("excel") || mimeType.contains("spreadsheet") || mimeType.contains("csv")) ext = ".xls";
            }
            if (ext.isEmpty()) ext = ".pdf";
            name = "Bandhumahal_" + System.currentTimeMillis() + ext;
        }
        if (name.length() > 140) name = name.substring(name.length() - 140);
        return name;
    }

    private void saveDataUrlToDownloads(final String dataOrBase64, final String rawName, final String rawMime) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q &&
                checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
            pendingBase64Data = dataOrBase64;
            pendingFileName = rawName;
            pendingMimeType = rawMime;
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, REQ_STORAGE);
                }
            });
            return;
        }

        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    String mime = (rawMime == null || rawMime.isEmpty()) ? "application/octet-stream" : rawMime;
                    String payload = dataOrBase64 == null ? "" : dataOrBase64;
                    if (payload.startsWith("data:")) {
                        int comma = payload.indexOf(',');
                        if (comma != -1) {
                            String meta = payload.substring(5, comma);
                            int semi = meta.indexOf(';');
                            if (semi != -1) {
                                String parsedMime = meta.substring(0, semi).trim();
                                if (!parsedMime.isEmpty()) mime = parsedMime;
                            } else if (!meta.trim().isEmpty()) {
                                mime = meta.trim();
                            }
                            payload = payload.substring(comma + 1);
                        }
                    }
                    final String fileName = sanitizeFileName(rawName, mime);
                    byte[] bytes = Base64.decode(payload.replaceAll("\\s+", ""), Base64.DEFAULT);
                    if (bytes == null || bytes.length == 0) {
                        throw new Exception("Empty file");
                    }

                    Uri savedUri = null;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        ContentValues values = new ContentValues();
                        values.put(MediaStore.Downloads.DISPLAY_NAME, fileName);
                        values.put(MediaStore.Downloads.MIME_TYPE, mime);
                        values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                        values.put(MediaStore.Downloads.IS_PENDING, 1);
                        ContentResolver resolver = getContentResolver();
                        savedUri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                        if (savedUri == null) throw new Exception("MediaStore insert failed");
                        OutputStream os = resolver.openOutputStream(savedUri);
                        if (os == null) throw new Exception("OutputStream null");
                        try {
                            os.write(bytes);
                            os.flush();
                        } finally {
                            os.close();
                        }
                        ContentValues done = new ContentValues();
                        done.put(MediaStore.Downloads.IS_PENDING, 0);
                        resolver.update(savedUri, done, null, null);
                    } else {
                        File dir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
                        if (!dir.exists()) dir.mkdirs();
                        File out = new File(dir, fileName);
                        if (out.exists()) {
                            int dot = fileName.lastIndexOf('.');
                            String base = dot > 0 ? fileName.substring(0, dot) : fileName;
                            String ext = dot > 0 ? fileName.substring(dot) : "";
                            out = new File(dir, base + "_" + System.currentTimeMillis() + ext);
                        }
                        FileOutputStream fos = new FileOutputStream(out);
                        try {
                            fos.write(bytes);
                            fos.flush();
                        } finally {
                            fos.close();
                        }
                    }

                    final Uri openUri = savedUri;
                    final String openMime = mime;
                    runOnUiThread(new Runnable() {
                        @Override
                        public void run() {
                            Toast.makeText(MainActivity.this, "ডাউনলোড সম্পন্ন হয়েছে: " + fileName, Toast.LENGTH_LONG).show();
                            showDownloadCompleteNotification(fileName, openUri, openMime);
                        }
                    });
                } catch (Exception e) {
                    runOnUiThread(new Runnable() {
                        @Override
                        public void run() {
                            Toast.makeText(MainActivity.this, "ডাউনলোড করতে সমস্যা হয়েছে", Toast.LENGTH_SHORT).show();
                        }
                    });
                }
            }
        }).start();
    }

    private void showDownloadCompleteNotification(String fileName, Uri fileUri, String mimeType) {
        try {
            NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationChannel ch = new NotificationChannel(DL_CHANNEL_ID, "ডাউনলোড বিজ্ঞপ্তি", NotificationManager.IMPORTANCE_DEFAULT);
                nm.createNotificationChannel(ch);
            }
            Notification.Builder b = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    ? new Notification.Builder(this, DL_CHANNEL_ID)
                    : new Notification.Builder(this);
            b.setSmallIcon(android.R.drawable.stat_sys_download_done)
                    .setContentTitle("ডাউনলোড সম্পন্ন হয়েছে")
                    .setContentText(fileName)
                    .setAutoCancel(true);

            if (fileUri != null) {
                Intent open = new Intent(Intent.ACTION_VIEW);
                open.setDataAndType(fileUri, mimeType == null ? "*/*" : mimeType);
                open.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                int flags = PendingIntent.FLAG_UPDATE_CURRENT;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |= PendingIntent.FLAG_IMMUTABLE;
                b.setContentIntent(PendingIntent.getActivity(this, (int) (System.currentTimeMillis() & 0xffff), open, flags));
            }
            nm.notify((int) (System.currentTimeMillis() & 0xffff), b.build());
        } catch (Exception ignored) {
        }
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

        @JavascriptInterface
        public void saveBase64File(String dataOrBase64, String fileName, String mimeType) {
            saveDataUrlToDownloads(dataOrBase64, fileName, mimeType);
        }

        @JavascriptInterface
        public void notifyDownloadError() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Toast.makeText(MainActivity.this, "ডাউনলোড করতে সমস্যা হয়েছে", Toast.LENGTH_SHORT).show();
                }
            });
        }
    }
}
