#!/usr/bin/env bash
# One-time setup: installs Android SDK Platform 36 (you accept its license)
# and creates the Play upload key plus android/keystore.properties.
# Your password is only typed here; it never leaves this machine.
set -euo pipefail
export JAVA_HOME="${JAVA_HOME:-$HOME/.local/jdk}"
export PATH="$JAVA_HOME/bin:$PATH"
SDK="$HOME/Android/Sdk"
KS="$HOME/platestudio-upload.jks"
PROPS="$(cd "$(dirname "$0")/.." && pwd)/android/keystore.properties"

echo "== Installing Android SDK Platform 36 (review and accept the license) =="
"$SDK/cmdline-tools/latest/bin/android" sdk --sdk="$SDK" install "platforms;android-36"

if [ -f "$KS" ]; then
  echo "== $KS already exists; not overwriting it =="
else
  echo "== Creating upload key at $KS =="
  while :; do
    read -rsp "Choose a keystore password (6+ chars): " P1; echo
    read -rsp "Repeat it: " P2; echo
    [ "$P1" = "$P2" ] && [ ${#P1} -ge 6 ] && break
    echo "Passwords didn't match or were too short. Try again."
  done
  export KS_PASS="$P1"
  keytool -genkeypair -v -keystore "$KS" -alias upload -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass:env KS_PASS -keypass:env KS_PASS
  umask 077
  printf 'storeFile=%s\nstorePassword=%s\nkeyAlias=upload\nkeyPassword=%s\n' "$KS" "$KS_PASS" "$KS_PASS" > "$PROPS"
  unset KS_PASS P1 P2
  echo "== Wrote $PROPS (git-ignored) =="
fi
echo
echo "Done. BACK UP $KS and your password somewhere safe — you need both for every future update."
