package com.bandhumahal.samiti2013;

import android.app.NotificationManager;
import android.content.Context;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import android.media.MediaPlayer;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.os.VibrationEffect;
import android.os.Vibrator;

public final class AlarmSoundPlayer {

    private static final Handler MAIN = new Handler(Looper.getMainLooper());
    private static MediaPlayer mediaPlayer;
    private static Ringtone fallbackRingtone;
    private static PowerManager.WakeLock wakeLock;
    private static Thread synthThread;
    private static volatile boolean playing = false;
    private static Runnable pendingStop;
    private static Runnable streamWatchdog;

    private AlarmSoundPlayer() {}

    public static synchronized void play(final Context ctx, final String kind, final String streamUrl, final float volume) {
        stop(ctx, -1);
        playing = true;
        acquireWakeLock(ctx);
        vibrate(ctx);

        final float safeVol = Math.max(0.25f, Math.min(1.0f, volume <= 0f ? 0.9f : volume));
        boolean tryStream = ("azan".equals(kind) || "iftar".equals(kind))
                && streamUrl != null && streamUrl.startsWith("http")
                && isOnline(ctx);

        if (tryStream) {
            playStreamWithFallback(ctx.getApplicationContext(), kind, streamUrl, safeVol);
        } else {
            playOfflineChime(ctx.getApplicationContext(), kind, safeVol);
        }

        int maxMs = "sehri".equals(kind) ? 45000 : 180000;
        pendingStop = new Runnable() {
            @Override
            public void run() {
                stop(ctx.getApplicationContext(), -1);
            }
        };
        MAIN.postDelayed(pendingStop, maxMs);
    }

    public static synchronized void stop(Context ctx, int notiId) {
        playing = false;
        if (pendingStop != null) {
            MAIN.removeCallbacks(pendingStop);
            pendingStop = null;
        }
        if (streamWatchdog != null) {
            MAIN.removeCallbacks(streamWatchdog);
            streamWatchdog = null;
        }
        if (synthThread != null) {
            synthThread.interrupt();
            synthThread = null;
        }
        if (mediaPlayer != null) {
            try {
                if (mediaPlayer.isPlaying()) mediaPlayer.stop();
                mediaPlayer.release();
            } catch (Exception ignored) {}
            mediaPlayer = null;
        }
        if (fallbackRingtone != null) {
            try {
                if (fallbackRingtone.isPlaying()) fallbackRingtone.stop();
            } catch (Exception ignored) {}
            fallbackRingtone = null;
        }
        if (wakeLock != null) {
            try {
                if (wakeLock.isHeld()) wakeLock.release();
            } catch (Exception ignored) {}
            wakeLock = null;
        }
        if (ctx != null && notiId > 0) {
            try {
                NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm != null) nm.cancel(notiId);
            } catch (Exception ignored) {}
        }
    }

    private static void playStreamWithFallback(final Context ctx, final String kind, final String streamUrl, final float vol) {
        try {
            final MediaPlayer mp = new MediaPlayer();
            mediaPlayer = mp;
            mp.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build());
            mp.setDataSource(streamUrl);
            mp.setVolume(vol, vol);
            mp.setOnPreparedListener(new MediaPlayer.OnPreparedListener() {
                @Override
                public void onPrepared(MediaPlayer player) {
                    if (!playing) return;
                    if (streamWatchdog != null) {
                        MAIN.removeCallbacks(streamWatchdog);
                        streamWatchdog = null;
                    }
                    try {
                        player.start();
                    } catch (Exception e) {
                        playOfflineChime(ctx, kind, vol);
                    }
                }
            });
            mp.setOnCompletionListener(new MediaPlayer.OnCompletionListener() {
                @Override
                public void onCompletion(MediaPlayer player) {
                    stop(ctx, -1);
                }
            });
            mp.setOnErrorListener(new MediaPlayer.OnErrorListener() {
                @Override
                public boolean onError(MediaPlayer player, int what, int extra) {
                    if (streamWatchdog != null) {
                        MAIN.removeCallbacks(streamWatchdog);
                        streamWatchdog = null;
                    }
                    try { player.release(); } catch (Exception ignored) {}
                    if (mediaPlayer == player) mediaPlayer = null;
                    if (playing) playOfflineChime(ctx, kind, vol);
                    return true;
                }
            });

            streamWatchdog = new Runnable() {
                @Override
                public void run() {
                    if (!playing) return;
                    try {
                        if (mediaPlayer != null && !mediaPlayer.isPlaying()) {
                            mediaPlayer.release();
                            mediaPlayer = null;
                            playOfflineChime(ctx, kind, vol);
                        }
                    } catch (Exception e) {
                        playOfflineChime(ctx, kind, vol);
                    }
                }
            };
            MAIN.postDelayed(streamWatchdog, 5000);
            mp.prepareAsync();
        } catch (Exception e) {
            playOfflineChime(ctx, kind, vol);
        }
    }

    private static void playOfflineChime(final Context ctx, final String kind, final float vol) {
        final boolean isSehri = "sehri".equals(kind);
        final boolean isPre = "pre".equals(kind);
        synthThread = new Thread(new Runnable() {
            @Override
            public void run() {
                AudioTrack track = null;
                try {
                    int sr = 22050;
                    double[] freqs = isSehri
                            ? new double[]{523.25, 659.25, 783.99, 1046.50, 783.99}
                            : (isPre
                                ? new double[]{392.00, 493.88, 587.33}
                                : new double[]{293.66, 349.23, 440.00, 392.00, 349.23, 293.66});
                    double[] durs = isSehri
                            ? new double[]{0.22, 0.22, 0.22, 0.42, 0.35}
                            : (isPre
                                ? new double[]{0.35, 0.35, 0.65}
                                : new double[]{0.75, 0.75, 0.95, 0.75, 0.85, 1.15});

                    int totalSamples = 0;
                    for (double d : durs) totalSamples += (int) (sr * (d + 0.08));
                    short[] pcm = new short[totalSamples];
                    int pos = 0;
                    for (int n = 0; n < freqs.length; n++) {
                        int count = (int) (sr * durs[n]);
                        int gap = (int) (sr * 0.08);
                        double f = freqs[n];
                        for (int i = 0; i < count && pos < pcm.length; i++, pos++) {
                            double t = (double) i / sr;
                            double env = Math.min(1.0, i / (sr * 0.03)) * Math.exp(-3.2 * t / durs[n]);
                            double wave = Math.sin(2.0 * Math.PI * f * t) * 0.75
                                    + Math.sin(2.0 * Math.PI * (f * 1.5) * t) * 0.25;
                            pcm[pos] = (short) Math.max(-32767, Math.min(32767, wave * env * vol * 28000));
                        }
                        pos += gap;
                    }

                    int bufBytes = pcm.length * 2;
                    track = new AudioTrack(
                            new AudioAttributes.Builder()
                                    .setUsage(AudioAttributes.USAGE_ALARM)
                                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                                    .build(),
                            new AudioFormat.Builder()
                                    .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                                    .setSampleRate(sr)
                                    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                                    .build(),
                            bufBytes,
                            AudioTrack.MODE_STATIC,
                            AudioManager.AUDIO_SESSION_ID_GENERATE
                    );
                    track.write(pcm, 0, pcm.length);

                    int loops = isSehri ? 14 : (isPre ? 1 : 2);
                    for (int k = 0; k < loops && playing && !Thread.currentThread().isInterrupted(); k++) {
                        track.stop();
                        track.reloadStaticData();
                        track.play();
                        long waitMs = (long) ((totalSamples * 1000.0) / sr) + (isSehri ? 700L : 500L);
                        Thread.sleep(waitMs);
                    }
                } catch (InterruptedException ignored) {
                } catch (Exception e) {
                    MAIN.post(new Runnable() {
                        @Override
                        public void run() {
                            playDefaultAlarmRingtone(ctx);
                        }
                    });
                } finally {
                    if (track != null) {
                        try { track.stop(); track.release(); } catch (Exception ignored) {}
                    }
                }
            }
        });
        synthThread.start();
    }

    private static void playDefaultAlarmRingtone(Context ctx) {
        if (!playing) return;
        try {
            Uri alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (alarmUri == null) alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            if (alarmUri != null) {
                fallbackRingtone = RingtoneManager.getRingtone(ctx, alarmUri);
                if (fallbackRingtone != null) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                        fallbackRingtone.setAudioAttributes(new AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_ALARM)
                                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                                .build());
                    }
                    fallbackRingtone.play();
                }
            }
        } catch (Exception ignored) {}
    }

    private static void acquireWakeLock(Context ctx) {
        try {
            PowerManager pm = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
            if (pm != null) {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "bms:AzanAlarmLock");
                wakeLock.acquire(90000L);
            }
        } catch (Exception ignored) {}
    }

    @SuppressWarnings("deprecation")
    private static void vibrate(Context ctx) {
        try {
            Vibrator vib = (Vibrator) ctx.getSystemService(Context.VIBRATOR_SERVICE);
            if (vib == null || !vib.hasVibrator()) return;
            long[] pattern = new long[]{0, 450, 220, 450, 220, 600};
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                vib.vibrate(VibrationEffect.createWaveform(pattern, -1));
            } else {
                vib.vibrate(pattern, -1);
            }
        } catch (Exception ignored) {}
    }

    @SuppressWarnings("deprecation")
    private static boolean isOnline(Context ctx) {
        try {
            ConnectivityManager cm = (ConnectivityManager) ctx.getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            NetworkInfo ni = cm.getActiveNetworkInfo();
            return ni != null && ni.isConnected();
        } catch (Exception e) {
            return false;
        }
    }
}
