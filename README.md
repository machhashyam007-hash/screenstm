# screenstm

A lightweight mobile-first prototype for an installable Android screen-streaming app inspired by local, global WebRTC, and RTSP sharing workflows.

## Features

- Native Android APK wrapper around the StreamCast mobile UI.
- Stream mode selector for Local MJPEG, Global WebRTC, and RTSP flows.
- Access card with viewer URL, stream ID, stream password, and quick actions.
- Start/stop stream interaction with a connected-client indicator.
- Settings and About tabs styled to match an Android-like bottom navigation experience.
- Progressive Web App (PWA) metadata, app icon, and offline cache so the same UI can also be installed from a mobile browser.


## Not seeing updates in GitHub?

The generated APK project and workflow are committed on the local `work` branch. If you do not see the updates in your GitHub repository, push the branch first:

```bash
git push origin work
```

If your clone does not have a GitHub remote yet, see [`REPO_UPDATE_HELP.md`](REPO_UPDATE_HELP.md).
Run those Git commands in a terminal inside your `screenstm` project folder. See [`REPO_UPDATE_HELP.md`](REPO_UPDATE_HELP.md) for computer, Codespaces, and Android/Termux options.

If GitHub only shows `README.md`, switch the branch dropdown to `work` or push this branch. The updated repo should also contain `app/`, `.github/`, `build.gradle`, `settings.gradle`, and the web/PWA files. See [`REPO_UPDATE_HELP.md`](REPO_UPDATE_HELP.md) for the full expected file list.

## Generate the APK yourself

You can generate an APK with Android Studio or from the command line. Android Studio is the easiest option if you are new to Android builds.

### Prerequisites

- Android Studio, or a local Android SDK installation.
- JDK 17 or newer.
- Android SDK Platform 35 and Android SDK Build-Tools installed.
- Gradle available on your PATH if you want to build from the command line.

### Option 1: Android Studio

1. Open Android Studio.
2. Select **Open** and choose this repository folder.
3. Wait for Gradle sync to finish.
4. Select **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
5. When Android Studio finishes, click **locate** in the build notification.
6. Copy the generated APK to your phone and install it.

### Option 2: Command line

From the repository root, run:

```bash
gradle :app:assembleDebug
```

The debug APK is created at:

```text
app/build/outputs/apk/debug/app-debug.apk
```

If Gradle cannot find your Android SDK, create `local.properties` in the repository root and point it at your SDK path:

```properties
sdk.dir=/path/to/Android/Sdk
```

Common SDK paths are:

- macOS: `/Users/<you>/Library/Android/sdk`
- Linux: `/home/<you>/Android/Sdk`
- Windows: `C:\Users\<you>\AppData\Local\Android\Sdk`

## Install the APK on Android

1. Generate the APK with Android Studio or `gradle :app:assembleDebug`.
2. Copy `app/build/outputs/apk/debug/app-debug.apk` to your Android phone.
3. Open the APK on your phone.
4. Allow **Install unknown apps** if Android asks.
5. Tap **Install** and launch **StreamCast**.

If your phone is connected with USB debugging enabled, you can install from your computer:

```bash
adb install app/build/outputs/apk/debug/app-debug.apk
```


## Can I generate the APK from my Android phone?

Yes, the easiest phone-only method is to use GitHub Actions from your Android browser. You do not need Android Studio on your phone for this method.

1. Push this repository to GitHub.
2. Open the repository in Chrome on your Android phone.
3. Tap **Actions**.
4. Open **Build Android APK**.
5. Tap **Run workflow**.
6. Wait for the workflow to finish.
7. Open the finished workflow run and download the **streamcast-debug-apk** artifact.
8. Extract the downloaded ZIP on your phone.
9. Tap `app-debug.apk`, allow **Install unknown apps** if prompted, and install **StreamCast**.

You can try command-line builds directly on Android with Termux, but it is not recommended for beginners because Android SDK, Java, Gradle, and build-tools setup is much harder on a phone. GitHub Actions is more reliable.

## Run the PWA locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Install the PWA on your mobile

This project can also be installed as a PWA from a browser.

### Android Chrome

1. Deploy the web files to an HTTPS website, or use `localhost` while testing on the same device.
2. Open the site in Chrome.
3. Tap the browser menu.
4. Tap **Install app** or **Add to Home screen**.
5. Launch **StreamCast** from your home screen.

### iPhone Safari

1. Deploy the web files to an HTTPS website.
2. Open the site in Safari.
3. Tap **Share**.
4. Tap **Add to Home Screen**.
5. Launch **StreamCast** from your home screen.

## Notes

- The APK currently wraps the prototype UI in an Android WebView.
- Real screen capture, WebRTC signaling, MJPEG serving, and RTSP streaming still need native Android or backend implementation.
