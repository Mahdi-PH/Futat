#!/bin/bash
# يثبّت نسخة ويلعب بها على هاتف افتراضي، ويسجّل الذاكرة وأي توقف:  play.sh app.apk مجلد_الصور
APK=$1 S=$2; P=com.mahdi.futat; mkdir -p $S; A="timeout 40 adb"
ok(){ if [ "$2" = 1 ]; then echo "ok  $1"; else echo "XX  $1"; bad=1; fi; }
alive(){ $A get-state 2>/dev/null | grep -c device; }
top(){ $A shell dumpsys activity activities | grep -m1 -i 'topResumedActivity' | grep -c $P; }
shot(){ $A exec-out screencap -p > $S/$1.png; }
mem(){ echo "mem $1 $($A shell dumpsys meminfo $P | grep -E 'TOTAL PSS' | tr -s ' ')  host $(free -m | awk '/Mem/{print $7}')M  emu alive $(alive)"; }
timeout 200 adb install -r $APK | tail -1; $A shell settings put secure immersive_mode_confirmations confirmed
$A logcat -G 16M; $A logcat -c; (adb logcat > /tmp/lc.txt 2>/dev/null &)
$A shell am start -W -n $P/.MainActivity | grep TotalTime; sleep 30; mem splash; $A shell input tap 540 1700; sleep 6; $A shell input tap 540 2150; sleep 10; shot 1; mem menu
$A shell input tap 540 1441; sleep 20; shot 2; mem start; $A shell input tap 540 1441; sleep 20; shot 3; mem play
for i in 1 2 3 4 5 6; do $A shell input swipe 250 1900 $((180+i*20)) $((1700+i*25)) 2500; for k in 1 2 3 4 5; do $A shell input tap 900 1950; done; $A shell input tap 620 2130; mem "fight $i"; done; shot 4; sleep 20; shot 5; mem end
ok "no freeze dialog" $([ "$($A shell dumpsys window windows | grep -c "Application Not Responding")" = 0 ] && echo 1); ok "on screen" $(top); ok "emulator alive" $(alive)
cat /tmp/lc.txt | grep -iE "MK |I Futat|chromium.*(gl|context|gpu)|lmkd|DEBUG  |ANR in|Reason:|Skipped [0-9]{3}|has died|renderer|FATAL" | tail -40 | cut -c1-230
grep -E "ANR in|Reason:|Input dispatching" /tmp/lc.txt | head -4 | cut -c1-300 | sed "s/^/ANRLOG /"; echo "--- emu.log"; tail -15 /tmp/emu.log | cut -c1-250; sudo dmesg | grep -iE "oom|killed|segfault" | tail -5
exit ${bad:-0}
