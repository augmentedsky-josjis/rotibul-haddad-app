package id.pondok.ratibulhaddad;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(WiridNativePlugin.class);
        super.onCreate(savedInstanceState);
    }

    /** Back tidak langsung keluar: serahkan ke JS (window.__wiridBack). */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().evaluateJavascript(
                    "window.__wiridBack ? window.__wiridBack() : 'no-handler'",
                    value -> { if (value != null && value.contains("no-handler")) finish(); });
        } else {
            finish();
        }
    }
}
