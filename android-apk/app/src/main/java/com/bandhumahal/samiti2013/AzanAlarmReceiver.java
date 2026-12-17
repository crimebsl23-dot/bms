package com.bandhumahal.samiti2013;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

public class AzanAlarmReceiver extends BroadcastReceiver {

    public static final String ACTION_FIRE_ALARM = "com.bandhumahal.samiti2013.FIRE_ALARM";
    public static final String ACTION_STOP_ALARM = "com.bandhumahal.samiti2013.STOP_ALARM";
    private static final String CHANNEL_ID = "bm_prayer_alarm_v2";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;
        String action = intent.getAction();
        int notiId = intent.getIntExtra("reqCode", 20001);

        if (ACTION_STOP_ALARM.equals(action)) {
            AlarmSoundPlayer.stop(context, notiId);
            return;
        }

        String title = intent.getStringExtra("title");
        String body = intent.getStringExtra("body");
        String kind = intent.getStringExtra("kind");
        String streamUrl = intent.getStringExtra("streamUrl");
        float volume = intent.getFloatExtra("volume", 0.9f);

        if (title == null || title.isEmpty()) title = "নামাজের ওয়াক্ত হয়েছে";
        if (body == null || body.isEmpty()) body = "নামাজের সময় হয়েছে।";
        if (kind == null || kind.isEmpty()) kind = "azan";

        showNotification(context, notiId, title, body);
        AlarmSoundPlayer.play(context, kind, streamUrl, volume);
    }

    @SuppressWarnings("deprecation")
    private void showNotification(Context ctx, int notiId, String title, String body) {
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel ch = new NotificationChannel(
                    CHANNEL_ID,
                    "নামাজ ও সাহারী অ্যালার্ম",
                    NotificationManager.IMPORTANCE_HIGH
            );
            ch.setDescription("নামাজ, ইফতার ও সাহারীর অটো আযান এবং অ্যালার্ম নোটিফিকেশন");
            ch.enableVibration(true);
            ch.setSound(null, null);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(ch);
        }

        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }

        Intent openIntent = new Intent(ctx, MainActivity.class);
        openIntent.putExtra("bm_action", "open_prayer");
        PendingIntent openPi = PendingIntent.getActivity(ctx, notiId + 1000, openIntent, piFlags);

        Intent stopIntent = new Intent(ctx, AzanAlarmReceiver.class);
        stopIntent.setAction(ACTION_STOP_ALARM);
        stopIntent.putExtra("reqCode", notiId);
        PendingIntent stopPi = PendingIntent.getBroadcast(ctx, notiId + 2000, stopIntent, piFlags);

        Notification.Builder nb = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(ctx, CHANNEL_ID)
                : new Notification.Builder(ctx);

        nb.setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle(title)
                .setContentText(body)
                .setContentIntent(openPi)
                .setAutoCancel(true)
                .setCategory(Notification.CATEGORY_ALARM)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .addAction(android.R.drawable.ic_media_pause, "বন্ধ করুন", stopPi);

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            nb.setPriority(Notification.PRIORITY_MAX);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN) {
            nb.setStyle(new Notification.BigTextStyle().bigText(body));
        }

        nm.notify(notiId, nb.build());
    }
}
