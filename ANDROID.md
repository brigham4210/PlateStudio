# Android app (Capacitor)

The web app is wrapped as an offline Android app with [Capacitor](https://capacitorjs.com). The web files are bundled into the app, so it works without a connection. Saved plates stay in the app's own storage.

- App ID: `io.github.brigham4210.platestudio` (permanent once uploaded to Play)
- Min Android 7.0 (API 24), target API 36
- "Save image" opens the Android share sheet (save to Photos/Files or send to an app)

## Build

Requires JDK 21 (`~/.local/jdk`) and the Android SDK (`~/Android/Sdk`).

```bash
export JAVA_HOME=~/.local/jdk ANDROID_HOME=~/Android/Sdk PATH=~/.local/jdk/bin:$PATH
npm install
npm run sync                       # copy web files into android/
cd android && ./gradlew bundleRelease assembleRelease
```

Outputs:
- Play bundle: `android/app/build/outputs/bundle/release/app-release.aab`
- APK: `android/app/build/outputs/apk/release/app-release.apk`

For every new release, raise `versionCode` (and `versionName`) in `android/app/build.gradle`. Play rejects a bundle that reuses a version code.

## Signing

Release builds are signed with the upload key `~/platestudio-upload.jks` (alias `upload`). Its password is in `~/platestudio-upload-password.txt` and in `android/keystore.properties`, which is git-ignored. **Back up the `.jks` and the password.** With Play App Signing you can ask Google to reset a lost upload key, but this takes time.

## First release on Google Play

1. Sign in to [Play Console](https://play.google.com/console). You need a developer account (one-time $25 fee and identity verification).
2. **Create app**: name "Plate Studio", default language, App, Free, then accept the declarations.
3. **Test and release → Testing → Closed testing**: create a track, add testers (an email list or Google Group).
   - New personal developer accounts need at least 12 testers opted in for 14 days in a row before production access opens.
4. **Create new release**: keep **Play App Signing** on (Google manages the app signing key, and you keep the upload key). Upload `app-release.aab` and add release notes.
5. Finish **Dashboard → Set up your app**:
   - Privacy policy URL (required). The app collects no data, so a short page saying so works, e.g. hosted on GitHub Pages.
   - App access: no login needed.
   - Ads: no.
   - Content rating questionnaire.
   - Target audience: choose 13+ (or 18+) unless you want the Families program rules.
   - Data safety: no data collected or shared. Plates are stored only on the device.
   - Government apps: no. Financial features: none. Health: none.
   - Store listing: short description (80 characters), full description, the 512×512 icon (`assets/play-store-icon-512.png`), a 1024×500 feature graphic, and at least 2 phone screenshots.
6. Send the release for review. After the closed test requirement is met, apply for production access, then promote the release to **Production**.

Store listing text ideas: "Design vanity license plate mock-ups for all 50 states and DC." Keep the note that it's a mock-up, not an official plate design and not affiliated with any DMV.
