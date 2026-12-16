package id.pondok.ratibulhaddad;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import java.util.Calendar;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Menyimpan daftar alarm dan menjadwalkannya lewat AlarmManager. */
final class AlarmScheduler {
    static final String ACTION_RING = "id.pondok.ratibulhaddad.RING";
    static final String ACTION_STOP = "id.pondok.ratibulhaddad.STOP";
    private static final int TEST_ID = 99;

    private static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("wirid-alarms", Context.MODE_PRIVATE);
    }

    static void replace(Context c, String json) throws JSONException {
        JSONArray old = new JSONArray(prefs(c).getString("list", "[]"));
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        for (int i = 0; i < old.length(); i++) {
            am.cancel(ring(c, old.getJSONObject(i)));
        }
        prefs(c).edit().putString("list", json).apply();
        scheduleAll(c);
    }

    static void scheduleAll(Context c) throws JSONException {
        JSONArray list = new JSONArray(prefs(c).getString("list", "[]"));
        for (int i = 0; i < list.length(); i++) {
            schedule(c, list.getJSONObject(i));
        }
    }

    static void schedule(Context c, JSONObject a) throws JSONException {
        Calendar next = Calendar.getInstance();
        next.set(Calendar.HOUR_OF_DAY, a.getInt("hour"));
        next.set(Calendar.MINUTE, a.getInt("minute"));
        next.set(Calendar.SECOND, 0);
        next.set(Calendar.MILLISECOND, 0);
        if (next.getTimeInMillis() <= System.currentTimeMillis() + 1000) {
            next.add(Calendar.DAY_OF_YEAR, 1);
        }
        setExact(c, next.getTimeInMillis(), ring(c, a));
    }

    static void test(Context c) throws JSONException {
        JSONObject a = new JSONObject();
        a.put("id", TEST_ID);
        a.put("title", "Tes Alarm Wirid");
        a.put("body", "Alarm berfungsi. Ketuk Matikan.");
        a.put("once", true);
        setExact(c, System.currentTimeMillis() + 60000, ring(c, a));
    }

    private static PendingIntent ring(Context c, JSONObject a) throws JSONException {
        Intent i = new Intent(c, AlarmReceiver.class).setAction(ACTION_RING).putExtra("alarm", a.toString());
        return PendingIntent.getBroadcast(c, a.getInt("id"), i,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static void setExact(Context c, long when, PendingIntent op) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, op);
            return;
        }
        PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class),
                PendingIntent.FLAG_IMMUTABLE);
        am.setAlarmClock(new AlarmManager.AlarmClockInfo(when, open), op);
    }
}
