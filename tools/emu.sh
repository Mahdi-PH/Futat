#!/bin/bash
# يثبّت APK قديمًا على هاتف افتراضي ويراقب تحديثه لنفسه:  emu.sh old.apk رقم_النسخة_المتوقع مجلد_الصور
APK=$1 WANT=$2 S=$3; P=com.mahdi.futat; mkdir -p $S; bad=0
ok(){ if [ "$2" = 1 ]; then echo "ok  $1"; else echo "XX  $1"; bad=1; fi; }
L(){ adb logcat -d -s Futat:* chromium:E AndroidRuntime:E; }
has(){ L | grep -q "$1" && echo 1 || echo 0; }
wait_(){ for i in $(seq 1 $2); do [ "$(has "$1")" = 1 ] && return; sleep 2; done; }
shot(){ adb exec-out screencap -p > $S/$1.png; }
open_(){ adb logcat -c; adb shell am start -W -n $P/.MainActivity | grep -E 'TotalTime'; }
adb shell dumpsys package com.google.android.webview | grep -m1 versionName
adb install -r $APK | tail -1
open_; wait_ "live version" 30; ok "starts with its own files" $(has "live version $OLD")
wait_ "live applied $WANT" 90; shot 1; ok "updated itself without install" $(has "live applied $WANT"); sleep 25; shot 2
ok "installed app is still the old one" $(adb shell dumpsys package $P | grep -c "versionName=1.0.$OLD")
adb shell input tap 540 1700; sleep 12; shot 3; L | grep -v "^-" | tail -15
adb shell am force-stop $P; adb shell svc wifi disable; adb shell svc data disable; sleep 4
open_; wait_ "live version" 30; ok "stays updated offline" $(has "live version $WANT"); sleep 25; adb shell input tap 540 1700; sleep 10; shot 4; L | tail -5
ok "still on screen" $(adb shell dumpsys activity activities | grep -m1 -i 'topResumedActivity' | grep -c $P)
top(){ adb shell dumpsys activity activities | grep -m1 -i 'topResumedActivity' | grep -c $P; }
for k in 1 2 3; do adb shell am force-stop $P; sleep 2; open_; sleep 14; ok "reopen $k" $(top); ok "reopen $k version" $(has "live version $WANT"); done
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell am force-stop $P; sleep 2; open_; sleep 15
adb shell input tap 540 1700; sleep 10; adb shell input tap 540 1440; sleep 45; shot 5; adb shell input swipe 250 1900 330 1750 4000; sleep 20; shot 6; ok "in the game" $(top)
adb shell dumpsys meminfo $P | grep -E 'TOTAL PSS' ; adb logcat -d | grep -iE "lmkd|DEBUG  |ANR in|has died|chromium.*(ERROR|console)" | tail -15 | cut -c1-220
ok "no crash" $([ "$(has 'FATAL EXCEPTION')" = 0 ] && echo 1)
exit $bad
