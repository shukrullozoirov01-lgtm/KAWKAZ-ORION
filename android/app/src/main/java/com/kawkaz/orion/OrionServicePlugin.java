package com.kawkaz.orion;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.content.ContextCompat;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

@CapacitorPlugin(
    name = "OrionService",
    permissions = {
        @Permission(
            alias = "microphone",
            strings = { Manifest.permission.RECORD_AUDIO }
        )
    }
)
public class OrionServicePlugin extends Plugin {

    @PluginMethod
    public void start(PluginCall call) {
        if (getPermissionState("microphone") !=
            com.getcapacitor.PermissionState.GRANTED) {
            requestPermissionForAlias(
                "microphone", call, "microphoneCallback"
            );
            return;
        }

        startOrionService(call);
    }

    @PermissionCallback
    private void microphoneCallback(PluginCall call) {
        if (getPermissionState("microphone") ==
            com.getcapacitor.PermissionState.GRANTED) {
            startOrionService(call);
        } else {
            call.reject("Иҷозати микрофон дода нашуд.");
        }
    }

    private void startOrionService(PluginCall call) {
        Intent intent = new Intent(getContext(), OrionVoiceService.class);

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                getContext().startForegroundService(intent);
            } else {
                getContext().startService(intent);
            }
            call.resolve();
        } catch (Exception e) {
            call.reject("Хидмати ORION оғоз нашуд.", e);
        }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        Intent intent = new Intent(getContext(), OrionVoiceService.class);
        getContext().stopService(intent);
        call.resolve();
    }
}
