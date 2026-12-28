#!/bin/bash
# Usage : BT=<build-tools> J=<android.jar> CLE=<fichier.jks> MDP=<mot de passe> ./fabriquer.sh
set -e; cd "$(dirname "$0")"; O=$(mktemp -d)
"$BT/aapt2" compile --dir res -o "$O/res.zip"
"$BT/aapt2" link -I "$J" --manifest AndroidManifest.xml -A ../jeu -o "$O/a.apk" "$O/res.zip"
javac -nowarn --release 8 -cp "$J" -d "$O/c" $(find java -name '*.java') 2>/dev/null
"$BT/d8" --lib "$J" --min-api 24 --output "$O" $(find "$O/c" -name '*.class')
(cd "$O" && zip -q a.apk classes.dex)
"$BT/zipalign" -f 4 "$O/a.apk" "$O/b.apk"
"$BT/apksigner" sign --ks "$CLE" --ks-pass env:MDP --out ../Vu-a-23h41.apk "$O/b.apk"; rm -f ../*.idsig
