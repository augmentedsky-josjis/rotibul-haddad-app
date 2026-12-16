package id.pondok.ratibulhaddad;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import org.json.JSONObject;

/** Membunyikan alarm sampai dimatikan (maksimal 3 menit). */
public class AlarmReceiver extends BroadcastReceiver {
    // v2: suara channel tidak bisa diganti setelah channel dibuat, jadi id baru
    private static final String CHANNEL = "wirid-alarm-v2";

    @Override
    @SuppressWarnings("deprecation")
    public void onReceive(Context c, Intent intent) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (AlarmScheduler.ACTION_STOP.equals(intent.getAction())) {
            nm.cancel(intent.getIntExtra("id", 0));
            return;
        }
        try {
            JSONObject a = new JSONObject(intent.getStringExtra("alarm"));
            int id = a.getInt("id");
            if (!a.optBoolean("once")) AlarmScheduler.schedule(c, a);

            // Suara alarm aplikasi: "Waktunya berzikir" (res/raw/wirid_alarm.ogg),
            // di-loop FLAG_INSISTENT sampai dimatikan / timeout 3 menit.
            // Fallback bunyi alarm bawaan bila resource tidak ditemukan.
            Uri sound = Uri.parse("android.resource://" + c.getPackageName() + "/raw/wirid_alarm");
            if (c.getResources().getIdentifier("wirid_alarm", "raw", c.getPackageName()) == 0)
                sound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            AudioAttributes attrs = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build();
            long[] pattern = {0, 700, 500, 700, 500};
            Notification.Builder b;
            if (Build.VERSION.SDK_INT >= 26) {
                NotificationChannel ch = new NotificationChannel(CHANNEL, "Alarm wirid", NotificationManager.IMPORTANCE_HIGH);
                ch.setSound(sound, attrs);
                ch.enableVibration(true);
                ch.setVibrationPattern(pattern);
                nm.createNotificationChannel(ch);
                b = new Notification.Builder(c, CHANNEL).setTimeoutAfter(180000);
            } else {
                b = new Notification.Builder(c).setSound(sound, attrs).setVibrate(pattern)
                        .setPriority(Notification.PRIORITY_MAX);
            }
            PendingIntent open = PendingIntent.getActivity(c, id, new Intent(c, MainActivity.class),
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            PendingIntent stop = PendingIntent.getBroadcast(c, 1000 + id,
                    new Intent(c, AlarmReceiver.class).setAction(AlarmScheduler.ACTION_STOP).putExtra("id", id),
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            Notification n = b.setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                    .setContentTitle(a.getString("title"))
                    .setContentText(a.getString("body"))
                    .setCategory(Notification.CATEGORY_ALARM)
                    .setContentIntent(open)
                    .setDeleteIntent(stop)
                    .setAutoCancel(true)
                    .addAction(android.R.drawable.ic_menu_close_clear_cancel, "Matikan", stop)
                    .build();
            n.flags |= Notification.FLAG_INSISTENT;
            nm.notify(id, n);
        } catch (Exception e) {
            android.util.Log.e("Wirid", "alarm gagal", e);
        }
    }
}
