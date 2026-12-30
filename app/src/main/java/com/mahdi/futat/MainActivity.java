package com.mahdi.futat;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.Log;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.PublicKey;
import java.security.cert.CertificateFactory;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** فُتات: اللعبة كاملة داخل التطبيق، وتعمل بلا إنترنت. الحساب والتحديث وحدهما يحتاجان اتصالًا. */
public class MainActivity extends Activity {
    /* نطاق محجوز من Google لملفات التطبيقات. لا تغيّره: تقدم اللاعب محفوظ تحته. */
    private static final String HOST = "appassets.androidplatform.net";
    /* خادم الحسابات: العنوان الخارجي الوحيد المسموح */
    private static final String CLOUD = "znlgatlbnaaurlmfjcgf.supabase.co";
    /* التحديثات الموقّعة: GitHub، ثم مرآة إن تعذّر */
    private static final String[] LIVE = {
            "https://raw.githubusercontent.com/Mahdi-PH/Futat/download/live/",
            "https://cdn.jsdelivr.net/gh/Mahdi-PH/Futat@download/live/"};
    private static final String APK = "https://github.com/Mahdi-PH/Futat/raw/download/Futat.apk";
    private static final long EVERY = 10 * 60 * 1000;
    private static final ExecutorService JOB = Executors.newSingleThreadExecutor();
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
    private Live live;
    private long asked;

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
        try {
            live = new Live(new File(getNoBackupFilesDir(), "live"),
                    n -> getAssets().open("www/" + n), MainActivity::fetch, signer());
            live.start();
            Log.i("Futat", "live version " + live.version());
        } catch (Exception e) {
            Log.w("Futat", "live off", e);
            live = null; // اللعبة تعمل من ملفات التطبيق نفسها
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
        web.addJavascriptInterface(new Bridge(), "FutatApp");
        setContentView(web, new ViewGroup.LayoutParams(-1, -1));
        hideBars();
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private InputStream file(String path) throws IOException {
        if (live != null) {
            try {
                return live.open(path);
            } catch (IOException e) {
                // نجرّب ملف التطبيق الأصلي
            }
        }
        return getAssets().open("www/" + path);
    }

    private static InputStream fetch(String name) throws IOException {
        IOException last = null;
        for (String b : LIVE) {
            try {
                HttpURLConnection c = (HttpURLConnection) new URL(b + name).openConnection();
                c.setConnectTimeout(12000);
                c.setReadTimeout(25000);
                if (c.getResponseCode() == 200) return c.getInputStream();
                c.disconnect();
                last = new IOException("http " + c.getResponseCode());
            } catch (IOException e) {
                last = e;
            }
        }
        throw last;
    }

    /** مفتاح التحقق هو مفتاح توقيع التطبيق المثبّت نفسه. */
    @SuppressWarnings("deprecation")
    private PublicKey signer() throws Exception {
        PackageManager m = getPackageManager();
        Signature s;
        if (Build.VERSION.SDK_INT >= 28) {
            PackageInfo i = m.getPackageInfo(getPackageName(), PackageManager.GET_SIGNING_CERTIFICATES);
            s = i.signingInfo.getApkContentsSigners()[0];
        } else s = m.getPackageInfo(getPackageName(), PackageManager.GET_SIGNATURES).signatures[0];
        return CertificateFactory.getInstance("X.509")
                .generateCertificate(new ByteArrayInputStream(s.toByteArray())).getPublicKey();
    }

    private void look() {
        long t = SystemClock.elapsedRealtime();
        if (live == null || asked != 0 && t - asked < EVERY) return;
        asked = t;
        Live l = live;
        JOB.execute(() -> {
            try {
                int v = l.check();
                Log.i("Futat", "live check: now " + l.version() + " ready " + v + (l.tooOld() ? " app too old" : ""));
                if (v > 0 || l.tooOld()) runOnUiThread(this::tell);
            } catch (IOException e) {
                Log.i("Futat", "live check failed: " + e.getMessage());
                asked = 0; // بلا إنترنت: نعيد عند العودة إلى التطبيق
            }
        });
    }

    private void tell() {
        if (web != null) web.evaluateJavascript("window.appUpdate&&appUpdate()", null);
    }

    /** ما تراه اللعبة من التطبيق. لا يأخذ أي عنوان أو ملف من الصفحة. */
    private class Bridge {
        @JavascriptInterface
        public int version() {
            return live == null ? 0 : live.version();
        }

        @JavascriptInterface
        public int ready() {
            return live == null ? 0 : live.ready();
        }

        @JavascriptInterface
        public boolean old() {
            return live != null && live.tooOld();
        }

        @JavascriptInterface
        public void ok() {
            if (live != null) JOB.execute(live::confirm);
        }

        @JavascriptInterface
        public void apply() {
            runOnUiThread(() -> {
                try {
                    if (web == null || live == null || !live.apply()) return;
                    Log.i("Futat", "live applied " + live.version());
                    web.clearCache(true);
                    web.loadUrl("https://" + HOST + "/index.html");
                } catch (IOException e) {
                    Log.w("Futat", "live apply", e);
                }
            });
        }

        @JavascriptInterface
        public void get() {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(APK)));
                } catch (RuntimeException e) {
                    Log.w("Futat", "no browser", e);
                }
            });
        }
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
                            text ? "utf-8" : null, 200, "OK", head, file(path.substring(1)));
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
            Log.w("Futat", "renderer gone, crashed=" + d.didCrash());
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
        look();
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
