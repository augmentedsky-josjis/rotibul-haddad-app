package id.pondok.ratibulhaddad;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.VibrationAttributes;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.MediaStore;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "WiridNative")
public class WiridNativePlugin extends Plugin {

    /** pattern: [getar, jeda, getar, ...] dalam milidetik */
    @PluginMethod
    @SuppressWarnings("deprecation")
    public void vibrate(PluginCall call) {
        try {
            Vibrator v = (Vibrator) getContext().getSystemService(Context.VIBRATOR_SERVICE);
            if (v == null || !v.hasVibrator()) {
                call.reject("HP ini tidak punya motor getar");
                return;
            }
            JSArray arr = call.getArray("pattern");
            long[] timings = new long[arr.length() + 1];
            for (int i = 0; i < arr.length(); i++) timings[i + 1] = arr.getLong(i);
            v.cancel();
            if (Build.VERSION.SDK_INT >= 33) {
                v.vibrate(VibrationEffect.createWaveform(timings, -1),
                        VibrationAttributes.createForUsage(VibrationAttributes.USAGE_ALARM));
            } else if (Build.VERSION.SDK_INT >= 26) {
                v.vibrate(VibrationEffect.createWaveform(timings, -1),
                        new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
            } else {
                v.vibrate(timings, -1);
            }
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    /** Mengganti seluruh daftar alarm harian */
    @PluginMethod
    public void setAlarms(PluginCall call) {
        try {
            AlarmScheduler.replace(getContext(), call.getArray("alarms").toString());
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    @PluginMethod
    public void testAlarm(PluginCall call) {
        try {
            AlarmScheduler.test(getContext());
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    /** Keluar aplikasi (tombol Keluar / back 2x di home). */
    @PluginMethod
    public void exitApp(PluginCall call) {
        call.resolve();
        if (getActivity() != null) getActivity().runOnUiThread(() -> getActivity().finish());
    }

    @PluginMethod
    public void saveBackup(PluginCall call) {
        try {
            String name = call.getString("name");
            byte[] bytes = call.getString("text").getBytes(StandardCharsets.UTF_8);
            JSObject result = new JSObject();
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues values = new ContentValues();
                values.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                values.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                ContentResolver cr = getContext().getContentResolver();
                Uri uri = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                try (OutputStream out = cr.openOutputStream(uri)) {
                    out.write(bytes);
                }
                result.put("location", "folder Download");
            } else {
                File file = new File(getContext().getExternalFilesDir(null), name);
                try (OutputStream out = new FileOutputStream(file)) {
                    out.write(bytes);
                }
                result.put("location", file.getAbsolutePath());
            }
            call.resolve(result);
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }
}
