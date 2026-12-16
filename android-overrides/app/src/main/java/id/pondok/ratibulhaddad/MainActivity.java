package id.pondok.ratibulhaddad;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(WiridNativePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
