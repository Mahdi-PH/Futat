package com.mahdi.futat;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

/** فُتات: اللعبة كاملة داخل التطبيق، وتعمل بلا إنترنت. الحساب وحده يحتاج اتصالًا. */
public class MainActivity extends Activity {
    /* نطاق محجوز من Google لملفات التطبيقات. لا تغيّره: تقدم اللاعب محفوظ تحته. */
    private static final String HOST = "appassets.androidplatform.net";
    /* خادم الحسابات: العنوان الخارجي الوحيد المسموح */
    private static final String CLOUD = "znlgatlbnaaurlmfjcgf.supabase.co";
    private static final Map<String, String> MIME = new HashMap<>();

    static {
        MIME.put("html", "text/html");
        MIME.put("js", "text/javascript");
        MIME.put("css", "text/css");
        MIME.put("json", "application/json");
        MIME.put("webp", "image/webp");
        MIME.put("png", "image/png");
        MIME.put("jpg", "image/jpeg");
        MIME.put("svg", "image/svg+xml");
        MIME.put("mp3", "audio/mpeg");
        MIME.put("woff2", "font/woff2");
    }

    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(26, 10, 34));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setLongClickable(false);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebViewClient(new Client());
        setContentView(web, new ViewGroup.LayoutParams(-1, -1));
        hideBars();
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            if (CLOUD.equals(r.getUrl().getHost()) && "https".equals(r.getUrl().getScheme())) return null;
            String path = r.getUrl().getPath();
            Map<String, String> head = new HashMap<>();
            head.put("Cache-Control", "no-cache");
            if (HOST.equals(r.getUrl().getHost()) && path != null && path.length() > 1) {
                try {
                    String type = MIME.get(path.substring(path.lastIndexOf('.') + 1));
                    boolean text = type != null && (type.startsWith("text") || type.endsWith("json"));
                    return new WebResourceResponse(type == null ? "application/octet-stream" : type,
                            text ? "utf-8" : null, 200, "OK", head, getAssets().open("www" + path));
                } catch (IOException ignored) {
                    // غير موجود
                }
            }
            /* لا شيء آخر يُطلب من خارج التطبيق */
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", head,
                    new ByteArrayInputStream(new byte[0]));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return !HOST.equals(r.getUrl().getHost());
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            /* إن أغلق النظام محرك العرض لقلة الذاكرة، تعود اللعبة من آخر حفظ */
            if (web != null) {
                ((ViewGroup) web.getParent()).removeView(web);
                web.destroy();
                web = null;
            }
            recreate();
            return true;
        }
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) hideBars();
    }

    /* زر الرجوع: يرجع داخل اللعبة، ومن القائمة الرئيسية يخفي التطبيق */
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (web == null) return;
        web.evaluateJavascript("window.appBack?appBack():0", r -> {
            if (!"1".equals(r)) moveTaskToBack(true);
        });
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            ((ViewGroup) web.getParent()).removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
