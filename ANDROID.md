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

Release builds are signed with the upload key `~/platestudio-upload.jks` (alias `upload`). Its password is in `~/platestudio-upload-password.txt` and in `android/keystore.properties`, which is git-ignored. In GitHub Actions the same key comes from the `ANDROID_KEYSTORE_FILE`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD` environment variables, which take precedence over `keystore.properties`. **Back up the `.jks` and the password.** With Play App Signing you can ask Google to reset a lost upload key, but this takes time.

## Releasing from GitHub Actions

`.github/workflows/play-release.yml` builds the signed bundle and uploads it to Google Play.

### Each release

1. Raise `versionCode` and `versionName` in `android/app/build.gradle`.
2. Write the release notes in `distribution/whatsnew/whatsnew-en-US` (500 characters at most).
3. Commit and push.
4. On GitHub, go to **Releases → Draft a new release**, create the tag `v` + `versionName` (for example `v1.0.3`) on `main`, and click **Publish release**.

Only publishing a GitHub Release uploads to Play. Pushing a tag on its own, or saving a draft release, does nothing. The release goes to the **internal** track and is available to testers right away, and the signed `.aab` is attached to the GitHub Release. The workflow stops without uploading if the release's tag doesn't match `versionName`.

To retry a failed upload, pick another track, or leave the release as a draft in Play Console, run the workflow by hand from **Actions → Release to Google Play → Run workflow**. Each run also keeps the `.aab` as a build artifact for 30 days.

### One-time setup

1. **Service account for Play.** In [Google Cloud Console](https://console.cloud.google.com), create a project (or use any), then **IAM & Admin → Service accounts → Create service account**. No roles are needed there. Open it, go to **Keys → Add key → JSON**, and download the key file.
2. **Give it access in Play Console.** **Users and permissions → Invite new users**, enter the service account's email, then under **App permissions** add Plate Studio with **Release apps to testing tracks** (add **Release to production** later if you want). Send the invite. It can take a few minutes, sometimes longer, before the API accepts the account.
3. **Add the repo secrets** in GitHub under **Settings → Secrets and variables → Actions → New repository secret**:

   | Secret | Value |
   | --- | --- |
   | `PLAY_SERVICE_ACCOUNT_JSON` | The whole JSON key file |
   | `UPLOAD_KEYSTORE_BASE64` | Output of `base64 -w0 ~/platestudio-upload.jks` |
   | `KEYSTORE_PASSWORD` | The keystore password |
   | `KEY_ALIAS` | `upload` |
   | `KEY_PASSWORD` | The key password (same as the keystore password unless you set it differently) |

   Or with the GitHub CLI, run each in this folder and paste the value when asked:

   ```bash
   gh secret set PLAY_SERVICE_ACCOUNT_JSON < path/to/service-account.json
   base64 -w0 ~/platestudio-upload.jks | gh secret set UPLOAD_KEYSTORE_BASE64
   gh secret set KEYSTORE_PASSWORD
   gh secret set KEY_ALIAS --body upload
   gh secret set KEY_PASSWORD
   ```

4. Delete the downloaded JSON key file once it's stored as a secret.

The job runs in a GitHub environment named `google-play`, created on first run. To require your approval before each upload, add yourself as a required reviewer under **Settings → Environments → google-play**.

Anyone with write access to the repo can publish a GitHub Release or run the workflow, and so publish to the testing tracks. Only give write access to people you would trust with releases.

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
