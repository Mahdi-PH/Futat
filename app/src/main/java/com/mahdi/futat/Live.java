package com.mahdi.futat;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.PublicKey;
import java.security.Signature;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

/**
 * يحدّث ملفات اللعبة داخل التطبيق المثبّت.
 * القائمة live.txt موقّعة بمفتاح التطبيق نفسه، وكل ملف يُقارن ببصمته قبل قبوله.
 * التحديث لا يعمل إلا مكتملًا، وإن لم تفتح اللعبة به مرتين يرجع وحده إلى ما قبله.
 */
final class Live {
    interface Source {
        InputStream open(String name) throws IOException;
    }

    /** تزيد فقط حين يحتاج التحديث تطبيقًا جديدًا (كود أندرويد نفسه). */
    static final int SHELL = 1;
    private static final int MAX_LIST = 400_000, MAX_FILE = 30_000_000, TRIES = 2;

    static final class Bundle {
        int version, shell;
        final Map<String, String> files = new LinkedHashMap<>();
        final Map<String, Integer> sizes = new LinkedHashMap<>();
    }

    private final File dir;
    private final Source base, net;
    private final PublicKey key;
    private Bundle own, now;
    private volatile int ready;
    private volatile boolean old;

    Live(File dir, Source base, Source net, PublicKey key) {
        this.dir = dir;
        this.base = base;
        this.net = net;
        this.key = key;
    }

    /** عند فتح التطبيق: يعتمد التحديث الجاهز، أو يتراجع عن تحديث لم يعمل. */
    synchronized void start() throws IOException {
        own = parse(read(base.open("live.txt"), MAX_LIST));
        now = own;
        dir.mkdirs();
        Bundle a = stored("active"), r = stored("ready");
        if (r != null && (a == null || r.version > a.version)) {
            swap();
            a = r;
        } else new File(dir, "ready").delete();
        if (a != null && !flag("ok", a.version)) {
            int n = count(a.version) + 1;
            if (n > TRIES) {
                write("bad", String.valueOf(a.version));
                new File(dir, "active").delete();
                if (new File(dir, "prev").exists()) new File(dir, "prev").renameTo(new File(dir, "active"));
                a = stored("active");
            } else write("tries", a.version + " " + n);
        }
        if (a != null) now = a;
        ready = 0;
    }

    int version() {
        return now.version;
    }

    int ready() {
        return ready;
    }

    boolean tooOld() {
        return old;
    }

    InputStream open(String path) throws IOException {
        Bundle b;
        synchronized (this) {
            b = now;
        }
        String h = b.files.get(path);
        if (h == null) throw new IOException(path);
        if (h.equals(own.files.get(path))) return base.open(path);
        return new FileInputStream(file(h));
    }

    /** اللعبة فتحت بسلام بهذه النسخة. */
    synchronized void confirm() {
        try {
            if (now == own || flag("ok", now.version)) return;
            write("ok", String.valueOf(now.version));
            sweep();
        } catch (IOException ignored) {
            // يُعاد في الفتح التالي
        }
    }

    /** ينزّل ما تغيّر فقط. يعيد رقم النسخة الجاهزة، أو 0. */
    int check() throws IOException {
        byte[] raw = read(net.open("live.txt"), MAX_LIST);
        Bundle b = verified(raw);
        if (b == null) throw new IOException("signature");
        if (b.version <= now.version || b.version <= ready || flag("bad", b.version)) return ready;
        if (b.shell > SHELL) {
            old = true;
            return ready;
        }
        for (Map.Entry<String, String> e : b.files.entrySet()) {
            String h = e.getValue();
            if (h.equals(own.files.get(e.getKey())) || file(h).length() == b.sizes.get(e.getKey())) continue;
            byte[] d = read(net.open("f/" + h), Math.min(MAX_FILE, b.sizes.get(e.getKey()) + 1));
            if (!h.equals(hash(d))) throw new IOException("hash " + e.getKey());
            file(h).getParentFile().mkdirs();
            put(file(h), d);
        }
        synchronized (this) {
            put(new File(dir, "ready"), raw);
            return ready = b.version;
        }
    }

    /** يشغّل التحديث الجاهز الآن. */
    synchronized boolean apply() throws IOException {
        if (ready == 0) return false;
        start();
        return true;
    }

    // ---------------------------------------------------------------- داخلي

    private void swap() {
        File a = new File(dir, "active"), p = new File(dir, "prev");
        p.delete();
        if (a.exists()) a.renameTo(p);
        new File(dir, "ready").renameTo(a);
    }

    private File file(String h) {
        return new File(dir, "f/" + h);
    }

    private Bundle stored(String name) {
        try {
            File f = new File(dir, name);
            if (!f.exists()) return null;
            Bundle b = verified(read(new FileInputStream(f), MAX_LIST));
            if (b != null && b.version > own.version && b.shell <= SHELL && !flag("bad", b.version)) {
                boolean all = true;
                for (Map.Entry<String, String> e : b.files.entrySet())
                    if (!e.getValue().equals(own.files.get(e.getKey()))
                            && file(e.getValue()).length() != b.sizes.get(e.getKey())) {
                        all = false;
                        break;
                    }
                if (all) return b;
            }
            f.delete();
        } catch (IOException ignored) {
            // يُعامل كأنه غير موجود
        }
        return null;
    }

    private Bundle verified(byte[] raw) throws IOException {
        int i = 0;
        while (i < raw.length && raw[i] != '\n') i++;
        if (i == raw.length || i % 2 != 0 || i > 2048) return null;
        byte[] sig = new byte[i / 2];
        for (int k = 0; k < sig.length; k++) {
            int hi = Character.digit(raw[2 * k], 16), lo = Character.digit(raw[2 * k + 1], 16);
            if (hi < 0 || lo < 0) return null;
            sig[k] = (byte) (hi << 4 | lo);
        }
        byte[] body = java.util.Arrays.copyOfRange(raw, i + 1, raw.length);
        try {
            Signature s = Signature.getInstance("SHA256withRSA");
            s.initVerify(key);
            s.update(body);
            if (!s.verify(sig)) return null;
        } catch (java.security.GeneralSecurityException e) {
            return null;
        }
        return parse(body);
    }

    private static Bundle parse(byte[] body) throws IOException {
        Bundle b = new Bundle();
        try {
            for (String l : new String(body, StandardCharsets.UTF_8).split("\n")) {
                if (l.startsWith("version ")) b.version = Integer.parseInt(l.substring(8).trim());
                else if (l.startsWith("shell ")) b.shell = Integer.parseInt(l.substring(6).trim());
                else if (l.length() > 66 && l.charAt(64) == ' ') {
                    String h = l.substring(0, 64);
                    int s = l.indexOf(' ', 65);
                    if (!h.matches("[0-9a-f]{64}")) throw new IOException("line");
                    b.sizes.put(l.substring(s + 1), Integer.parseInt(l.substring(65, s)));
                    b.files.put(l.substring(s + 1), h);
                }
            }
        } catch (RuntimeException e) {
            throw new IOException("list");
        }
        if (b.version < 1 || !b.files.containsKey("index.html")) throw new IOException("list");
        return b;
    }

    private void sweep() {
        Set<String> keep = new HashSet<>();
        for (String n : new String[]{"active", "prev", "ready"}) {
            Bundle b = stored(n);
            if (b != null) keep.addAll(b.files.values());
        }
        File[] all = new File(dir, "f").listFiles();
        if (all != null) for (File f : all) if (!keep.contains(f.getName())) f.delete();
    }

    private boolean flag(String name, int v) {
        return String.valueOf(v).equals(text(name));
    }

    private int count(int v) {
        String[] p = text("tries").split(" ");
        return p.length == 2 && p[0].equals(String.valueOf(v)) ? Integer.parseInt(p[1]) : 0;
    }

    private String text(String name) {
        try {
            return new String(read(new FileInputStream(new File(dir, name)), 64), StandardCharsets.UTF_8);
        } catch (IOException e) {
            return "";
        }
    }

    private void write(String name, String v) throws IOException {
        put(new File(dir, name), v.getBytes(StandardCharsets.UTF_8));
    }

    /** يكتب كاملًا أو لا يكتب. */
    private static void put(File f, byte[] d) throws IOException {
        File t = new File(f.getPath() + ".tmp");
        try (FileOutputStream o = new FileOutputStream(t)) {
            o.write(d);
            o.getFD().sync();
        }
        if (!t.renameTo(f)) throw new IOException("rename");
    }

    static byte[] read(InputStream in, int max) throws IOException {
        try (InputStream i = in) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[16384];
            for (int n; (n = i.read(b)) > 0; ) {
                o.write(b, 0, n);
                if (o.size() > max) throw new IOException("size");
            }
            return o.toByteArray();
        }
    }

    static String hash(byte[] d) throws IOException {
        try {
            StringBuilder s = new StringBuilder();
            for (byte x : MessageDigest.getInstance("SHA-256").digest(d)) s.append(String.format("%02x", x));
            return s.toString();
        } catch (java.security.GeneralSecurityException e) {
            throw new IOException(e);
        }
    }
}
