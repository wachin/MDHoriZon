---
description: "Practical guide, tested on MX Linux 25 / Debian 13, with Android Studio installed in and an Android phone connected via USB."
tags:
  - debian
  - mx-linux
  - linux
  - nodejs
alternate: ES/Android/MarkText-Android/20260920-Compilar-MarkText-Android-APK/Compilar-MarkText-Android-APK
---
# How to Build MarkText for Android and Send the APK to Your Phone

![](images/Portada.webp)

Practical guide, tested on **MX Linux 25 / Debian 13**, with **Android Studio installed in `/opt/android-studio`** and an Android phone connected via USB.

At the end you will have the APK installed on the phone, with the **local images** feature (the ones in an `images/` folder next to your `.md`) working.

---

## 0. Quick summary (what is actually used)

```bash
cd ~/AndroidStudioProjects/marktext-android

pnpm install        # 1) dependencies
pnpm android:sync   # 2) builds the web app and copies it to the Android project
pnpm android:open   # 3) opens Android Studio
```

And then inside Android Studio: wait for the *Gradle sync* and press **Run ▶**.

If you prefer **without Android Studio** (terminal only, with the phone connected):

```bash
cd ~/AndroidStudioProjects/marktext-android/android
sh gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

---

## 1. Requirements (only once)

| What | How to check it | Note |
| --- | --- | --- |
| Node.js + pnpm | `node -v` · `pnpm -v` | The repo pins `pnpm@10.33.3` |
| Android Studio | applications menu, or `ls /opt/android-studio/bin/studio.sh` | On this machine it is in `/opt` |
| Android SDK | `echo $ANDROID_HOME`, or Android Studio → *SDK Manager* | Needs **platform 36** and **build-tools 35** |
| JDK 21 | `java -version` | Android Studio already includes one |

> **Important:** do not update pnpm even if it warns you that a new version is available. The project pins `pnpm@10.33.3` in `package.json`; jumping to another version may rewrite `pnpm-lock.yaml` and dirty your changes.

---

## 2. Configuration done only ONCE

### 2.1 Making `pnpm android:open` find Android Studio

**Symptom.** When running `pnpm android:open`, this appears:

```
[error] Unable to launch Android Studio. Is it installed?
        Attempted to open Android Studio at: /usr/local/android-studio/bin/studio.sh
        You can configure this with the CAPACITOR_ANDROID_STUDIO_PATH environment variable.
```

The Capacitor CLI looks in `/usr/local/android-studio` by default, but here it is in `/opt`.

**Solution.**

```bash
echo 'export CAPACITOR_ANDROID_STUDIO_PATH=/opt/android-studio/bin/studio.sh' >> ~/.bashrc
source ~/.bashrc
```

Check that it was set:

```bash
echo $CAPACITOR_ANDROID_STUDIO_PATH
# /opt/android-studio/bin/studio.sh
```

> ⚠️ **Do not put this variable in any file in the repository** (neither `.env`, nor `capacitor.config.ts`, nor a versioned `local.properties`). It is configuration for *your* machine: if it slips into a commit, the maintainer will reject it.

### 2.2 Install Android SDK Build-Tools 35 (if needed)

**Symptom.** When building:

```
Failed to find Build Tools revision 35.0.0
```

The Android Gradle Plugin (8.13.0) uses build-tools 35 by default.

**Solution.** Android Studio → **SDK Manager** → **SDK Tools** tab → check **Show Package Details** (bottom right) → expand **Android SDK Build-Tools** → check **35.0.0** → *Apply*.

---

## 3. Build step by step

### 3.1 `pnpm install` — dependencies

```bash
cd ~/AndroidStudioProjects/marktext-android
pnpm install
```

**Normal messages you will see:**

- `? The modules directory at ".../node_modules" will be removed and reinstalled from scratch. Proceed?` → answer **`Y`**. It only reinstalls dependencies; it does not touch your code.
- A box saying `Update available! 10.33.3 → 12.x.x` → **ignore it** (see the warning in point 1).

**When finished, check the lockfile:**

```bash
git status --short
```

If `M pnpm-lock.yaml` appears, it is a known drift and **unrelated** to your changes: pnpm resolves the `file-icons` tarball to another commit. Revert it so your commits stay clean:

```bash
git checkout -- pnpm-lock.yaml
```

### 3.2 `pnpm android:sync` — build the web app and copy it to Android

```bash
pnpm android:sync
```

This does internally:

1. `pnpm typecheck` → checks types with `vue-tsc`.
2. `vite build` → generates the web app in `dist/`.
3. `cap sync android` → copies `dist/` to `android/app/src/main/assets/public/` and updates the Capacitor configuration.

**Expected output:**

```
✓ built in 5.36s
✔ Copying web assets from dist to android/app/src/main/assets/public
✔ Creating capacitor.config.json in android/app/src/main/assets
✔ update android in 59.63ms
[info] Sync finished in 0.272s
```

**Normal message (not an error):**

```
(!) Some chunks are larger than 500 kB after minification.
```

It is only a size warning for the *bundles*. It does not affect operation.

### 3.3 `pnpm android:open` — open Android Studio

```bash
pnpm android:open
```

It opens Android Studio directly in the project's `android/` folder.

### 3.4 Build and install from Android Studio

1. **Wait for the *Gradle sync*.** At the bottom you will see a progress bar; the first time it takes quite a while. When it finishes, there is no bar anymore.
   - If it does not start on its own: *File → Sync Project with Gradle Files*.
2. **Connect the phone** via USB with **USB debugging** enabled (see point 4.1). It should appear in the device dropdown in the top bar.
3. Press **Run ▶** (or `Shift+F10`).
4. Android Studio builds, installs, and opens the app on the phone.

**Where the generated APK is left** (if you want to copy it somewhere else):

```
android/app/build/outputs/apk/debug/app-debug.apk
```

To generate it without running it: *Build → Build App Bundle(s) / APK(s) → Build APK(s)*.

### 3.5 Alternative: build from the terminal only (without the IDE)

```bash
cd ~/AndroidStudioProjects/marktext-android/android
sh gradlew assembleDebug
```

> Use **`sh gradlew`**, not `./gradlew`: in this repository the `gradlew` file is stored **without execute permission**, so `./gradlew` gives `Permission denied`.

The APK is left in:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 4. Send the APK to the phone

### 4.1 Enable USB debugging (once per phone)

1. Settings → **About phone** → tap **Build number** 7 times (*Developer options* become enabled).
2. Settings → **Developer options** → enable **USB debugging**.
3. Connect the USB cable. On the phone a dialog appears: *Allow USB debugging?* → **Allow** (and check "Remember").

Check that the computer sees it:

```bash
adb devices
# It should list your phone as "device", not "unauthorized"
```

### 4.2 Option A — install via USB with `adb` (the most convenient)

```bash
cd ~/AndroidStudioProjects/marktext-android
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

- `-r` reinstalls keeping the app's data (if the signature matches).
- If `adb` is not in the PATH: `~/Android/Sdk/platform-tools/adb`.

### 4.3 Option B — copy the file and open it on the phone

1. Copy `app-debug.apk` to the phone (via MTP from the file manager, or `adb push`).
2. On the phone, open it with the file manager.
3. Android will ask to allow **installing apps from unknown sources** for that app → grant it.

### 4.4 ⚠️ Signature conflict (very common)

If you have the **release** version installed (the APK from GitHub) and try to install the **debug** one, it fails:

```
INSTALL_FAILED_UPDATE_INCOMPATIBLE: Package io.github.renakoni.marktextandroid
signatures do not match previously installed version
```

The debug build is signed with the *debug keystore* (`~/.android/debug.keystore`), different from the release one.

**Solution:** uninstall MarkText from the phone first (you will lose drafts and the recent list), or try it on another device/emulator.

---

## 5. Messages that **look like** errors but are not

| Message | What it is | What to do |
| --- | --- | --- |
| `SDK processing. This version only understands SDK XML versions up to 3 but an SDK XML file of version 4 was encountered...` | Mismatch between your Android Studio (IDE) and the SDK packages, which are newer. It is cosmetic. | Nothing. The build works the same. It only goes away by updating Android Studio. |
| `Project update recommended — Android Gradle plugin version 8.13.0 has an upgrade version available` | The *AGP Upgrade Assistant* suggests upgrading the Android Gradle Plugin. | **Do not accept it.** Click *Remind me later* / *Don't ask again*. It would change `android/build.gradle` and the wrapper, unnecessary risk and noise in the repository. |
| `WARNING: Using flatDir should be avoided because it doesn't support any meta-data formats.` | Warning from the Capacitor configuration. | Nothing. |
| `Unable to initialize metrics, ensure ~/.android is writable` | Android Studio could not write a usage metric. | Nothing. |
| `Some chunks are larger than 500 kB after minification` | Size of the web *bundles*. | Nothing. |
| `Update available! 10.33.3 → 12.x.x` (pnpm) | There is a newer pnpm. | Do not update (the repo pins 10.33.3). |

---

## 6. Common problems

| Symptom | Cause | Solution |
| --- | --- | --- |
| `[error] Unable to launch Android Studio` | Capacitor looks for the IDE in `/usr/local` | See **2.1** |
| `Failed to find Build Tools revision 35.0.0` | Build-tools 35 is missing | See **2.2** |
| `./gradlew: Permission denied` | `gradlew` without execute bit | Use `sh gradlew ...` |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Debug vs. release signature | Uninstall the app first (see **4.4**) |
| `adb devices` empty or `unauthorized` | USB debugging off / not authorized | See **4.1** |
| `git status` shows `M pnpm-lock.yaml` | pnpm resolution drift | `git checkout -- pnpm-lock.yaml` |
| The app opens but local images do not show | Folder permission not granted | See **7** |

---

## 7. Test the local images feature

This version already loads the images that are **in a folder next to your `.md`**.

1. Copy the document's **entire folder** to the phone, not just the `.md`. For example:
   ```
   /sdcard/Documents/8vo/20260920-MarkText-.../
   ├── MarkText.md
   └── images/
       └── Designer.png
   ```
   Both the `.md` **and** its `images/` folder must go.
2. Open `MarkText.md` from MarkText (home → **Open**).
3. A dialog will appear:

   > **Show local images?**
   > This document links N images stored in the folder “...”. Allow MarkText to access that folder to show them.
   > **[ Allow ] [ Not now ]**

   Press **Allow**.
4. Android's folder picker opens, already positioned in the document's folder. Confirm with **Use this folder** / **Allow**.
5. The images appear. **The grant is remembered**: subsequent documents in that same folder do not ask again.

**Useful details:**

- If you press **Not now**, the images stay hidden; reopening the document asks again.
- An image you type **while editing** (for example `![](images/otra.png)`) is also resolved, as long as the folder has already been granted.
- **Exporting to PDF** also includes these local images.
- To revoke the permission: Android Settings → Apps → MarkText → *Storage and permissions*, or from the system folder picker itself.

---

## 8. Git workflow (keeping commits clean)

```bash
cd ~/AndroidStudioProjects/marktext-android

# Before starting work, check that you are not carrying strange changes
git status --short

# After building, pnpm may have touched the lockfile on its own:
git checkout -- pnpm-lock.yaml      # if it appears modified and you did not change it
```

Things that **must not** go into a commit in this repository:

- `pnpm-lock.yaml` with the `file-icons` drift (it is not your change).
- The `CAPACITOR_ANDROID_STUDIO_PATH` variable (it is from your machine).
- Personal folders such as `8vo/`, `node_modules/`, `dist/`, `android/app/build/` (they are already in `.gitignore`).

---

## 9. Final cheat sheet

```bash
# Build everything and open the IDE
cd ~/AndroidStudioProjects/marktext-android
pnpm install
pnpm android:sync
pnpm android:open
# …wait for Gradle sync and press Run ▶

# Or, without the IDE:
cd ~/AndroidStudioProjects/marktext-android/android
sh gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk

# If something breaks, rebuild clean:
sh gradlew clean assembleDebug
```

---

*Local document. The `8vo/` folder is ignored by git, so this manual is not uploaded to the repository.*
