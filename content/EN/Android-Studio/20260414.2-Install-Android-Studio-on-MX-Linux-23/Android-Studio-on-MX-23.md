---
description: "If you use MX Linux and want to start developing Android applications, in this guide you will learn how to correctly install Android Studio step by step…"
tags:
  - debian
  - ubuntu
  - mx-linux
  - av-linux
alternate: ES/Android-Studio/20260414.2-Instalar-Android-Studio-en-MX-Linux-23/Android-Studio-en-MX-23
---
# How to install Android Studio on MX Linux - Step-by-step guide


![](images/Portada.webp)

If you use **MX Linux** and want to start developing Android applications, in this guide you will learn how to correctly install **Android Studio** step by step, including virtualization configuration to use the emulator quickly.

---

## Prerequisites

Before starting, make sure you have:

* ✔ MX Linux installed (Debian-based)
* ✔ Internet connection
* ✔ At least 8 GB of free space (recommended)
* ✔ Processor with virtualization (Intel or AMD)

---

## Step 1: Download Android Studio

1. Go to the official page:
   👉 [https://developer.android.com/studio](https://developer.android.com/studio)

2. Download the version for Linux (`.tar.gz`)

---

## Step 2: Extract the file

> **📌 If you come from Windows:** the file you downloaded (`.tar.gz`) is simply a compressed file, like a `.zip` or a `.rar`. "Extract" means decompressing it so you can use its content. Also, on Linux **folders** are also called **directories**: they are two names for the same thing.

You have two ways to do it. Choose the one that is most convenient for you:

### Option A: With right-click, no commands (the easiest)

1. Open the **file manager** (on MX Linux it is called **Thunar**; it would be the equivalent of Windows Explorer).
2. Go into the **Downloads** folder, or the folder where you have the file saved if you moved it somewhere else.
3. **Right-click** on the file `android-studio-....tar.gz` and choose **"Extract Here"** (depending on the system it may also say "Extract to this folder" or something similar).

Done! You do not need to type any command. You will see a new folder appear called:

```bash
android-studio
```

### Option B: With the terminal

**1. Place yourself in the folder where the file is.** Again you have two paths:

* **From the file manager (recommended):** go into the **Downloads** folder (or wherever you have the file), **right-click on an empty space** of the folder —not on any file— and choose **"Open Terminal Here"** (or "Open in Terminal", depending on the system). Practically all current Linux file managers have this option, and it opens the terminal already located inside that folder, without needing to navigate with commands.

* **Navigating manually:** open a terminal and type:

```bash
cd ~/Descargas
```

(`cd` means "change directory", that is, move to another folder, and `~` is your personal folder, the equivalent of `C:\Users\TuUsuario` on Windows. If you saved the file in another folder, replace `Descargas` with the name of that folder.)

**2. Extract the file:**

```bash
tar -xvzf android-studio-*.tar.gz
```

With this the folder will also be created:

```bash
android-studio
```

---

## Step 3: Move to /opt (this is the installation I do)

> **📌 What is `/opt`?** It is a **directory** (folder) of the system where additional programs that do not come with the operating system are installed, as is the case with Android Studio. It would be the equivalent of `C:\Program Files` on Windows. To write to it you need administrator permissions, hence the `sudo`, which works like Windows' "Run as administrator": it will ask for your password (do not worry if when you type it **nothing appears on screen**, it is normal: type it and press Enter).

If you have the terminal open in the folder where `android-studio` ended up (for example **Downloads**, using the trick of right-clicking on an empty space → "Open Terminal Here"), move it to `/opt` with:

```bash
sudo mv android-studio /opt/
```

## Step 3.1: Allow automatic IDE updates

If you installed Android Studio in `/opt`, the folder probably belongs to the `root` user. In that case, when Android Studio detects a new version it will show a message indicating that it does not have write permissions and will not be able to update automatically.

To allow the IDE itself to install its updates, change the owner of the folder to your user:

```bash
sudo chown -R $USER:$USER /opt/android-studio
```

You can check that the change was made correctly with:

```bash
ls -ld /opt/android-studio
```

The output should show your username as the owner.

From that moment on, Android Studio will be able to download and install its own updates from:

**Help → Check for Updates...**

> **Note:** This only changes the owner of the Android Studio folder. It does not affect the rest of the `/opt` directory or pose a security problem for a personal-use machine.

---

## ▶Step 4: Run Android Studio

```bash
/opt/android-studio/bin/studio
```

---

## Step 5: Initial configuration

When it opens for the first time:

1. Select:
   👉 **Standard**

2. Accept all licenses

3. Wait for it to download:

   * Android SDK
   * Necessary tools
   * Emulator

---

---

## Step 5.1: Android Studio asks to create a KDE wallet (KWallet)

**Important.-** The following may or may not happen, it depends on the tools that come with your operating system; if your Linux operating system brings some encryption tool such as gnome-keyring and not KWallet, it will work with the one that is installed

The following happened to me when installing Android Studio on AV Linux MXe from (and it could happen on another Linux Operating System):

[https://www.bandshed.net/](https://www.bandshed.net/)

and when running **Android Studio** for the first time a window similar to this appeared:

> **KDE Wallet Service**
>
> The application has requested to create a new wallet called **kdewallet**.

This is completely **normal** and **does not indicate any error**.

Android Studio needs a secure place to store confidential information, for example:

- ✔ Your Google account credentials
- ✔ Access tokens
- ✔ Plugin passwords
- ✔ Git credentials
- ✔ Other sensitive data

On Linux, this type of information is usually stored in a **credential manager** (Keyring). On your system **KWallet**, the password manager of the KDE project, has been detected.

### Which option to choose?

The window offers two options:

- **Classic, Blowfish-encrypted file**
- **Use GPG encryption, for better protection**

### ✔ Recommendation for most users

Select:

**Classic, Blowfish-encrypted file**

and click on:

**Next**

Afterwards you will be asked to create a password for the wallet.

You can use the same password you log in to Linux with or a different one.

This option is the simplest and works perfectly for the vast majority of users.

### When to use GPG?

The option:

**Use GPG encryption**

is aimed at advanced users who already use **GnuPG (GPG)** to encrypt files or digitally sign documents and who already have a configured GPG key.

If you have never used GPG, the most recommended option is **Classic (Blowfish)**.

### What happens if I press "Cancel"?

Android Studio will normally continue starting.

However:

- some services might ask you to log in again every time you open the IDE;
- some plugins might not remember their credentials;
- passwords will not be stored securely.

Therefore, it is recommended to create the wallet the first time this wizard appears.

### Can I change this later?

Yes.

If later you want to change the KWallet configuration or delete the created wallet, you can do so from the KWallet administration tools without needing to reinstall Android Studio.

> **Note:** The creation of this wallet only happens the first time an application needs to store credentials securely. Once created, Android Studio will reuse it automatically in future runs.

---

## Step 6: Enable virtualization

If you want to use the Emulator (you might not use it and just connect your phone to the computer so you can test the App on your phone), for the emulator to work quickly, you must enable **KVM**.

### Check CPU support

```bash
egrep -c '(vmx|svm)' /proc/cpuinfo
```

If it returns a number greater than 0 → ✔ compatible

---

### Install necessary tools

```bash
sudo apt update
sudo apt install cpu-checker qemu-kvm libvirt-daemon-system libvirt-clients bridge-utils
```

---

### Check KVM

```bash
kvm-ok
```

It should show:

```
KVM acceleration can be used
```

---

### Give permissions to the user

```bash
sudo usermod -aG kvm $USER
sudo usermod -aG libvirt $USER
```

👉 Restart the system after this

---

### 🔍 Check groups

```bash
groups
```

It should include:

```
kvm libvirt
```

---

## Step 7: Create a shortcut (recommended)

So as not to use the terminal every time:

```bash
gedit ~/.local/share/applications/android-studio.desktop
```

Content:

```
[Desktop Entry]
Version=1.0
Type=Application
Name=Android Studio
Exec=/opt/android-studio/bin/studio
Icon=/opt/android-studio/bin/studio.png
Categories=Development;IDE;
Terminal=false
```

Save and done.

---

## Step 8: Test the emulator

1. Open Android Studio
2. Go to **Device Manager**
3. Create a device (example: Pixel)
4. Start the emulator

👉 Thanks to KVM, it will work quickly

# References

* How to configure VM acceleration on Linux  
[https://developer.android.com/studio/run/emulator-acceleration?utm_source=android-studio-app&utm_medium=app&hl=es-419#vm-linux](https://developer.android.com/studio/run/emulator-acceleration?utm_source=android-studio-app&utm_medium=app&hl=es-419#vm-linux)  

* Android Studio Official Download  
  [https://developer.android.com/studio](https://developer.android.com/studio)  

* Install Android Studio on Linux  
  [https://developer.android.com/studio/install#linux](https://developer.android.com/studio/install#linux)  

* KVM Virtualization Guide (Linux)  
  [https://help.ubuntu.com/community/KVM](https://help.ubuntu.com/community/KVM)  

* Debian Wiki - KVM  
  [https://wiki.debian.org/KVM](https://wiki.debian.org/KVM)  

* Android Developers Documentation  
  [https://developer.android.com/docs](https://developer.android.com/docs)  


---
