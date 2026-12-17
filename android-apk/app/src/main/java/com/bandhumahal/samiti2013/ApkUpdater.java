package com.bandhumahal.samiti2013;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.DownloadManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.Settings;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

public final class ApkUpdater {

    private static final String VERSION_URL = "https://crimebsl23-dot.github.io/bms/apk-version.json";
    private static final String FALLBACK_APK_URL = "https://github.com/crimebsl23-dot/bms/releases/latest/download/BandhumahalSamiti.apk";
    private static final String PREFS = "bm_apk_updater";
    private static final String KEY_LAST_CHECK = "last_check_ms";

    private static long activeDownloadId = -1L;
    private static Uri pendingInstallUri = null;
    private static BroadcastReceiver dlReceiver = null;

    private ApkUpdater() {}

    public static void checkForUpdate(final Activity activity, final boolean manual) {
        if (activity == null || activity.isFinishing()) return;
        final SharedPreferences sp = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        long now = System.currentTimeMillis();
        if (!manual && (now - sp.getLong(KEY_LAST_CHECK, 0L)) < 3 * 3600 * 1000L) {
            return;
        }
        sp.edit().putLong(KEY_LAST_CHECK, now).apply();

        new Thread(new Runnable() {
            @Override
            public void run() {
                HttpURLConnection conn = null;
                try {
                    URL url = new URL(VERSION_URL + "?t=" + System.currentTimeMillis());
                    conn = (HttpURLConnection) url.openConnection();
                    conn.setConnectTimeout(6000);
                    conn.setReadTimeout(6000);
                    conn.setUseCaches(false);
                    if (conn.getResponseCode() != 200) {
                        if (manual) showToast(activity, "আপডেট সার্ভারের সাথে সংযোগ হয়নি।");
                        return;
                    }
                    BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "UTF-8"));
                    StringBuilder sb = new StringBuilder();
                    String line;
                    while ((line = br.readLine()) != null) sb.append(line);
                    br.close();

                    JSONObject json = new JSONObject(sb.toString());
                    final int remoteCode = json.optInt("versionCode", 0);
                    final String remoteName = json.optString("versionName", "");
                    final String apkUrl = json.optString("apkUrl", FALLBACK_APK_URL);
                    final String notes = json.optString("notes", "নতুন সুবিধা ও ত্রুটি সমাধান যুক্ত হয়েছে।");
                    final boolean forceUpdate = json.optBoolean("forceUpdate", false);

                    final int currentCode = BuildConfig.VERSION_CODE;
                    activity.runOnUiThread(new Runnable() {
                        @Override
                        public void run() {
                            if (activity.isFinishing()) return;
                            if (remoteCode > currentCode) {
                                showUpdateDialog(activity, remoteName, apkUrl, notes, forceUpdate);
                            } else if (manual) {
                                Toast.makeText(activity, "আপনার অ্যাপটি সর্বশেষ ভার্সনে (v" + BuildConfig.VERSION_NAME + ") আছে।", Toast.LENGTH_SHORT).show();
                            }
                        }
                    });
                } catch (Exception e) {
                    if (manual) showToast(activity, "ইন্টারনেট না থাকায় আপডেট যাচাই করা যায়নি।");
                } finally {
                    if (conn != null) conn.disconnect();
                }
            }
        }).start();
    }

    public static void resumePendingInstall(Activity activity) {
        if (pendingInstallUri == null || activity == null) return;
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || activity.getPackageManager().canRequestPackageInstalls()) {
            Uri uri = pendingInstallUri;
            pendingInstallUri = null;
            launchInstaller(activity, uri);
        }
    }

    private static void showUpdateDialog(final Activity activity, final String versionName, final String apkUrl, final String notes, final boolean forceUpdate) {
        String title = "নতুন আপডেট (v" + (versionName.isEmpty() ? "নতুন" : versionName) + ")";
        String msg = notes + "\n\nআপডেট করলে আগের লগইন ও নামাজ-রমজানের সেটিংস ঠিক থাকবে।";
        AlertDialog.Builder b = new AlertDialog.Builder(activity)
                .setTitle(title)
                .setMessage(msg)
                .setCancelable(!forceUpdate)
                .setPositiveButton("এখনই আপডেট করুন", new DialogInterface.OnClickListener() {
                    @Override
                    public void onClick(DialogInterface dialog, int which) {
                        startDownloadAndInstall(activity, apkUrl, versionName);
                    }
                });
        if (!forceUpdate) {
            b.setNegativeButton("পরে", null);
        }
        b.show();
    }

    private static void startDownloadAndInstall(final Activity activity, String apkUrl, String versionName) {
        try {
            DownloadManager dm = (DownloadManager) activity.getSystemService(Context.DOWNLOAD_SERVICE);
            if (dm == null) {
                activity.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(apkUrl)));
                return;
            }
            unregisterReceiver(activity);
            dlReceiver = new BroadcastReceiver() {
                @Override
                public void onReceive(Context context, Intent intent) {
                    long id = intent.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1L);
                    if (id != activeDownloadId) return;
                    unregisterReceiver(activity);
                    DownloadManager mgr = (DownloadManager) context.getSystemService(Context.DOWNLOAD_SERVICE);
                    if (mgr == null) return;
                    DownloadManager.Query q = new DownloadManager.Query().setFilterById(id);
                    Cursor c = mgr.query(q);
                    try {
                        if (c != null && c.moveToFirst()) {
                            int status = c.getInt(c.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS));
                            if (status == DownloadManager.STATUS_SUCCESSFUL) {
                                Uri apkUri = mgr.getUriForDownloadedFile(id);
                                if (apkUri != null) {
                                    launchInstaller(activity, apkUri);
                                    return;
                                }
                            }
                        }
                        showToast(activity, "আপডেট ডাউনলোড সম্পন্ন হয়নি।");
                    } catch (Exception e) {
                        showToast(activity, "আপডেট চালু করতে সমস্যা হয়েছে।");
                    } finally {
                        if (c != null) c.close();
                    }
                }
            };
            IntentFilter filter = new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                activity.registerReceiver(dlReceiver, filter, Context.RECEIVER_EXPORTED);
            } else {
                activity.registerReceiver(dlReceiver, filter);
            }

            String fileName = "BandhumahalSamiti-" + (versionName.isEmpty() ? "update" : versionName) + ".apk";
            DownloadManager.Request req = new DownloadManager.Request(Uri.parse(apkUrl));
            req.setTitle("বন্ধুমহল সমিতি আপডেট (v" + versionName + ")");
            req.setDescription("নতুন ভার্সন ডাউনলোড হচ্ছে...");
            req.setMimeType("application/vnd.android.package-archive");
            req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            req.setDestinationInExternalFilesDir(activity, Environment.DIRECTORY_DOWNLOADS, fileName);
            activeDownloadId = dm.enqueue(req);
            Toast.makeText(activity, "আপডেট ডাউনলোড শুরু হয়েছে...", Toast.LENGTH_LONG).show();
        } catch (Exception e) {
            try {
                activity.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(apkUrl)));
            } catch (Exception ignored) {}
        }
    }

    private static void launchInstaller(Activity activity, Uri apkUri) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !activity.getPackageManager().canRequestPackageInstalls()) {
            pendingInstallUri = apkUri;
            Toast.makeText(activity, "আপডেট ইনস্টল করতে অনুমতি চালু করে ব্যাক করুন।", Toast.LENGTH_LONG).show();
            try {
                Intent permIntent = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + activity.getPackageName()));
                activity.startActivity(permIntent);
            } catch (Exception ignored) {}
            return;
        }
        try {
            Intent install = new Intent(Intent.ACTION_VIEW);
            install.setDataAndType(apkUri, "application/vnd.android.package-archive");
            install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(install);
        } catch (Exception e) {
            Toast.makeText(activity, "ডাউনলোড ফোল্ডার থেকে APK ফাইলটি ইনস্টল করুন।", Toast.LENGTH_LONG).show();
        }
    }

    private static void unregisterReceiver(Activity activity) {
        if (dlReceiver != null) {
            try { activity.unregisterReceiver(dlReceiver); } catch (Exception ignored) {}
            dlReceiver = null;
        }
    }

    private static void showToast(final Activity activity, final String msg) {
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (!activity.isFinishing()) {
                    Toast.makeText(activity, msg, Toast.LENGTH_SHORT).show();
                }
            }
        });
    }
}
