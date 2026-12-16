package id.pondok.ratibulhaddad;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Alarm hilang saat HP restart atau aplikasi diperbarui: jadwalkan ulang. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        String action = intent.getAction();
        if (Intent.ACTION_BOOT_COMPLETED.equals(action) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)) {
            try {
                AlarmScheduler.scheduleAll(c);
            } catch (Exception e) {
                android.util.Log.e("Wirid", "jadwal ulang gagal", e);
            }
        }
    }
}
