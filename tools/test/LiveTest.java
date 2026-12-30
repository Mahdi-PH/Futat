package com.mahdi.futat;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.security.*;
import java.util.*;

/** javac -d /tmp/o app/src/main/java/com/mahdi/futat/Live.java tools/test/LiveTest.java && java -cp /tmp/o com.mahdi.futat.LiveTest */
public class LiveTest {
    static Map<String, byte[]> apk = new TreeMap<>(), web = new HashMap<>();
    static List<String> got = new ArrayList<>();
    static KeyPair kp, evil;
    static File dir;
    static boolean cut;
    static int bad;

    static void ok(String n, boolean v) { System.out.println((v ? "ok  " : "XX  ") + n); if (!v) bad++; }
    static byte[] b(String s) { return s.getBytes(StandardCharsets.UTF_8); }
    static byte[] list(int v, int shell, Map<String, byte[]> f) throws Exception {
        StringBuilder s = new StringBuilder("version " + v + "\nshell " + shell + "\n");
        for (Map.Entry<String, byte[]> e : f.entrySet()) s.append(Live.hash(e.getValue())).append(' ').append(e.getValue().length).append(' ').append(e.getKey()).append('\n');
        return b(s.toString());
    }
    static void publish(int v, int shell, Map<String, byte[]> f, KeyPair k) throws Exception {
        byte[] l = list(v, shell, f);
        Signature s = Signature.getInstance("SHA256withRSA"); s.initSign(k.getPrivate()); s.update(l);
        StringBuilder h = new StringBuilder(); for (byte x : s.sign()) h.append(String.format("%02x", x));
        ByteArrayOutputStream o = new ByteArrayOutputStream(); o.write(b(h + "\n")); o.write(l);
        web.clear(); web.put("live.txt", o.toByteArray());
        for (byte[] d : f.values()) web.put("f/" + Live.hash(d), d);
    }
    static Live open(int v) throws Exception {
        Map<String, byte[]> a = new TreeMap<>(apk); a.put("live.txt", list(v, 1, apk));
        Live l = new Live(dir, n -> { if (!a.containsKey(n)) throw new FileNotFoundException(n); return new ByteArrayInputStream(a.get(n)); },
            n -> { got.add(n); if (!web.containsKey(n) || cut && n.startsWith("f/")) throw new IOException("net " + n); return new ByteArrayInputStream(web.get(n)); }, kp.getPublic());
        l.start(); return l;
    }
    static String get(Live l, String p) { try { return new String(Live.read(l.open(p), 1 << 20), StandardCharsets.UTF_8); } catch (IOException e) { return null; } }
    static String fails(Live l) { try { l.check(); return null; } catch (IOException e) { return e.getMessage(); } }

    public static void main(String[] z) throws Exception {
        KeyPairGenerator g = KeyPairGenerator.getInstance("RSA"); g.initialize(2048); kp = g.generateKeyPair(); evil = g.generateKeyPair();
        dir = Files.createTempDirectory("live").toFile();
        apk.put("index.html", b("A")); apk.put("ui.js", b("one")); apk.put("ui/قط.webp", b("cat"));
        Live l = open(6); ok("base", l.version() == 6 && "one".equals(get(l, "ui.js")));
        ok("offline is quiet", fails(l) != null && get(l, "ui.js").equals("one"));
        Map<String, byte[]> n = new TreeMap<>(apk); n.put("ui.js", b("two")); n.put("new.js", b("new"));
        publish(7, 1, n, evil); ok("wrong key refused", "signature".equals(fails(l)) && l.ready() == 0);
        publish(7, 1, n, kp); byte[] t = web.get("live.txt"); t[t.length - 5]++; ok("edited list refused", "signature".equals(fails(l)));
        publish(7, 1, n, kp); web.put("f/" + Live.hash(b("two")), b("hax")); ok("edited file refused", fails(l).startsWith("hash") && l.ready() == 0);
        publish(7, 1, n, kp); cut = true; ok("cut download", fails(l) != null && l.ready() == 0); cut = false;
        l = open(6); ok("still old after cut", l.version() == 6);
        got.clear(); ok("ready", l.check() == 7 && l.ready() == 7); ok("only changed files", got.size() == 2);
        ok("not mixed while playing", "one".equals(get(l, "ui.js")) && get(l, "new.js") == null);
        ok("apply now", l.apply() && l.version() == 7 && "two".equals(get(l, "ui.js")) && "new".equals(get(l, "new.js")) && "cat".equals(get(l, "ui/قط.webp")));
        l.confirm(); l = open(6); ok("kept after reopen", l.version() == 7); got.clear(); l.check(); ok("nothing to fetch", got.size() == 1 && l.ready() == 0);
        n.put("ui.js", b("broken")); publish(8, 1, n, kp); l.check(); l = open(6); ok("applied on next open", l.version() == 8);
        l = open(6); ok("second try", l.version() == 8); l = open(6); ok("rolled back", l.version() == 7 && "two".equals(get(l, "ui.js")));
        ok("bad one not fetched again", l.check() == 0 && l.ready() == 0); l = open(6); ok("stays back", l.version() == 7);
        n.put("ui.js", b("fixed")); publish(9, 1, n, kp); l.check(); l = open(6); l.confirm(); ok("fix arrives", l.version() == 9 && "fixed".equals(get(l, "ui.js")));
        publish(7, 1, apk, kp); ok("no going back to older", l.check() == 0);
        publish(10, 2, n, kp); l.check(); ok("needs new app", l.tooOld() && l.ready() == 0);
        n.put("a.js", b("a")); publish(11, 1, n, kp); l.check(); n.put("a.js", b("b")); publish(12, 1, n, kp); l.check(); l = open(6); ok("jumps to latest", l.version() == 12 && "b".equals(get(l, "a.js"))); l.confirm();
        ok("clean store", new File(dir, "f").list().length <= 4);
        new File(dir, "f/" + Live.hash(b("fixed"))).delete(); l = open(6); ok("lost file falls back", get(l, "ui.js") != null && l.version() < 12);
        l.check(); l = open(6); ok("heals", l.version() == 12); l.confirm();
        l = open(13); ok("newer app wins", l.version() == 13 && "one".equals(get(l, "ui.js")));
        Files.write(new File(dir, "active").toPath(), b("junk")); l = open(6); ok("junk state safe", l.version() == 6);
        System.out.println(bad + " bad"); System.exit(bad == 0 ? 0 : 1);
    }
}
