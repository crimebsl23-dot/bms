package com.bandhumahal.samiti2013;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

public final class PrayerAlarmScheduler {

    private static final String PREFS = "bm_native_alarms_v2";
    private static final String KEY_JSON = "alarms_json";
    private static final int MIN_REQ_CODE = 20000;
    private static final int MAX_REQ_CODE = 20060;

    private PrayerAlarmScheduler() {}

    public static void syncAlarms(Context ctx, String jsonArrayStr) {
        cancelScheduledIntents(ctx);
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        sp.edit().putString(KEY_JSON, jsonArrayStr == null ? "[]" : jsonArrayStr).apply();
        scheduleSavedAlarms(ctx);
    }

    public static void cancelAll(Context ctx) {
        cancelScheduledIntents(ctx);
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        sp.edit().remove(KEY_JSON).apply();
    }

    public static void scheduleSavedAlarms(Context ctx) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String raw = sp.getString(KEY_JSON, "[]");
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null || raw == null) return;

        long now = System.currentTimeMillis();
        try {
            JSONArray arr = new JSONArray(raw);
            for (int i = 0; i < arr.length() && i < 55; i++) {
                JSONObject obj = arr.optJSONObject(i);
                if (obj == null) continue;
                long triggerAt = obj.optLong("triggerAtMs", 0L);
                if (triggerAt <= now - 15000L) continue;
                if (triggerAt < now) triggerAt = now + 1500L;

                int reqCode = MIN_REQ_CODE + obj.optInt("slot", i);
                Intent intent = new Intent(ctx, AzanAlarmReceiver.class);
                intent.setAction(AzanAlarmReceiver.ACTION_FIRE_ALARM);
                intent.putExtra("reqCode", reqCode);
                intent.putExtra("title", obj.optString("title", "নামাজের ওয়াক্ত হয়েছে"));
                intent.putExtra("body", obj.optString("body", "নামাজের সময় হয়েছে।"));
                intent.putExtra("kind", obj.optString("kind", "azan"));
                intent.putExtra("streamUrl", obj.optString("streamUrl", ""));
                intent.putExtra("volume", (float) obj.optDouble("volume", 0.9));

                int flags = PendingIntent.FLAG_UPDATE_CURRENT;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    flags |= PendingIntent.FLAG_IMMUTABLE;
                }
                PendingIntent pi = PendingIntent.getBroadcast(ctx, reqCode, intent, flags);

                boolean canExact = true;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    canExact = am.canScheduleExactAlarms();
                }

                if (canExact) {
                    Intent showIntent = new Intent(ctx, MainActivity.class);
                    PendingIntent showPi = PendingIntent.getActivity(ctx, reqCode + 500, showIntent, flags);
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                        am.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAt, showPi), pi);
                    } else {
                        am.setExact(AlarmManager.RTC_WAKEUP, triggerAt, pi);
                    }
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pi);
                } else {
                    am.set(AlarmManager.RTC_WAKEUP, triggerAt, pi);
                }
            }
        } catch (Exception ignored) {}
    }

    private static void cancelScheduledIntents(Context ctx) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        int flags = PendingIntent.FLAG_NO_CREATE;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        for (int code = MIN_REQ_CODE; code <= MAX_REQ_CODE; code++) {
            Intent intent = new Intent(ctx, AzanAlarmReceiver.class);
            intent.setAction(AzanAlarmReceiver.ACTION_FIRE_ALARM);
            PendingIntent pi = PendingIntent.getBroadcast(ctx, code, intent, flags);
            if (pi != null) {
                am.cancel(pi);
                pi.cancel();
            }
        }
    }
}
