---
description: "In one sentence: an AppImage is a Linux program packed into a single file. It is not installed: it is run."
tags:
  - appimage
  - debian
  - ubuntu
  - linux
alternate: ES/AppImage/20260916-Que-es-una-AppImage/AppImage
---
# What an AppImage is and how to use it

![](images/Portada.webp)

**In one sentence:** an AppImage is a Linux program packed into **a single file**. It is not installed: it is run.

And to run it **you do not need the terminal**: just mark it as executable from the file manager and
double-click.

---

## What it is exactly

An `.AppImage` file is a single file that contains **the program, its dependencies, and a small runtime
environment**. When you run it, it temporarily mounts itself and starts.

| Feature                | Detail                                                                         |
| ---------------------- | ------------------------------------------------------------------------------ |
| **Not installed**      | Copies nothing to `/usr`, does not touch the system, leaves no trace            |
| **No root needed**     | No `sudo`, no password                                                         |
| **Portable**           | The same file works on another distribution or on a flash drive                |
| **Single file**        | Easy to copy, move, and delete                                                 |
| **Larger**             | Carries its dependencies inside, so it usually takes up more than a normal package |
| **Does not integrate by itself** | By design it **does not** create a menu entry, icon, or file association |

That last point is surprising at first, but it is intentional: the point is that it is portable. If you want a
menu entry, you add it yourself (I explain how at the end).

### What is inside?

You can look. Any AppImage accepts `--appimage-extract` and unpacks its content into a `squashfs-root/` folder:

```bash
./marktext-linux-*.AppImage --appimage-extract
```

There you will see the program, the libraries it carries, and —very useful— **the icons**, which you can copy if you want to create a
menu entry.

---

## How to use it **without a terminal** (the easy way)

You only have to do one thing, once: **give it execute permission**. This is the same as `chmod +x`,
but with the mouse.

### In Thunar (XFCE)

1. Open the file manager and go to the folder where you downloaded the AppImage (for example `~/Descargas`).
2. **Right-click** on the `.AppImage` file.
3. Choose **Properties**.
4. Go to the **Permissions** tab.
5. Check the box **"Allow this file to run as a program"**
   (_Allow this file to run as a program_). Depending on the version, it may appear as **"Executable"**.
6. **Close the window.**
7. Now **double-click** the file: it opens.

> If double-clicking asks you what to do, choose **Execute**. If it offers to remember the decision,
> check it so it does not ask again.

### In other file managers

The path is the same, only the exact name of the checkbox changes:

| Desktop    | File manager | Path                                                                                 |
| ---------- | ------------ | ------------------------------------------------------------------------------------ |
| XFCE       | Thunar       | Properties → **Permissions** → "Allow this file to run as a program"                 |
| GNOME      | Nautilus     | Properties → **Permissions** → "Executable as program"                               |
| KDE        | Dolphin      | Properties → **Permissions** → **"Is executable"** checkbox                          |
| Cinnamon   | Nemo         | Properties → **Permissions** → "Allow executing file as program"                     |
| MATE       | Caja         | Properties → **Permissions** → "Allow executing file as program"                     |
| LXQt       | PCManFM-Qt   | Properties → **Permissions** → **"Executable"** checkbox                             |

In newer GNOME versions, that option may appear as a switch at the **top** of the Properties window,
instead of inside a tab.

---

## How to use it **with a terminal** (if you like the terminal)

It is exactly the same, but written out:

```bash
cd ~/Descargas
chmod +x marktext-linux-*.AppImage
./marktext-linux-*.AppImage
```

**What each line does:**

| Line                                 | What it does                                                           |
| ------------------------------------ | ---------------------------------------------------------------------- |
| `cd ~/Descargas`                     | Enters the folder where the file is (`~` is your home folder)          |
| `chmod +x marktext-linux-*.AppImage` | Gives it execute permission. **Only needed the first time**            |
| `./marktext-linux-*.AppImage`        | Runs it                                                                |

**Three details worth knowing:**

- The `./` at the beginning **is necessary**. It is not decoration: Linux does not look for programs in the current folder
  for security reasons, so you have to say "this one here".
- If there is **more than one AppImage** matching the `*` wildcard in the folder, the command will fail due to ambiguity.
  In that case write the full name.
- When you close the terminal, **the program usually stays open**. If you want the terminal to be free,
  add `&` at the end or launch it from the menu.

---

## Useful AppImage options

The format itself understands some options, and they work without installing anything:

| Option                       | What it is for                                                                                                       |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `--appimage-extract`         | Unpacks the content into `squashfs-root/` (to look inside or extract the icon)                                       |
| `--appimage-extract-and-run` | Runs it **without** mounting it with FUSE. It is the trick when FUSE is missing                                      |
| `--appimage-mount`           | Mounts it and tells you in which folder, so you can explore it                                                       |
| `--appimage-portable-home`   | Saves the configuration in a `.home` folder **next to the AppImage**, instead of in your `~`. Perfect for a flash drive |
| `--appimage-portable-config` | The same, but for the configuration folder                                                                           |
| `--appimage-version`         | Shows the runtime version                                                                                            |

Example of portable use (leaves the configuration next to the file, without touching your system):

```bash
./marktext-linux-*.AppImage --appimage-portable-home
```

---

## Put it in the menu (optional)

If you are going to use the program often, you will want it to appear in the applications menu. Two paths:

### By hand, without installing anything

Create the file `~/.local/share/applications/marktext.desktop`:

```ini
[Desktop Entry]
Type=Application
Name=MarkText
Exec=/home/TU_USUARIO/Apps/marktext.AppImage %U
Icon=/home/TU_USUARIO/Apps/marktext.png
Terminal=false
Categories=Office;TextEditor;
MimeType=text/markdown;
```

Change `TU_USUARIO` to your username. You extract the icon with `--appimage-extract` and copy the PNG that
appears inside. Save the AppImage in a fixed folder, for example `~/Apps`.

### With a tool that does everything

- **[AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher)**: the first time you run an AppImage
  it offers _«Integrate and run»_; it moves it to `~/Applications`, extracts the icon, and creates the menu entry.
  Note: **it is not in the Debian or Ubuntu repositories**, its `.deb` is downloaded from its releases page, and
  the current version is a _beta_.
- **[Gear Lever](https://flathub.org/apps/it.mijorus.gearlever)**: modern alternative, available on Flathub
  ("Manage AppImages").

---

## Uninstall it

This is the nice thing about the format: **you delete the file and that's it**.

```bash
rm ~/Apps/marktext.AppImage
```

Nothing remains in the system (unlike `.deb`, Snap, or Flatpak). If you created a menu entry, delete
the `.desktop` file too, and if you used portable mode, the `.home` folder.

---

## Common problems and their solution

| Symptom                                                                  | Cause                                                                                     | Solution                                                                                                              |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| It does not open when double-clicking                                    | It does not have execute permission                                                       | Properties → Permissions → mark it as executable                                                                      |
| It opens as text, in the editor                                          | The file manager is configured to open it as text                                         | Mark it as executable; if it insists, check "Open with" in Properties                                                 |
| `dlopen(): error loading libfuse.so.2` or "AppImages require FUSE to run" | **FUSE 2** is missing (it is the most common cause)                                       | `sudo apt install libfuse2` — on Debian 13 the package is called **`libfuse2t64`** — or use `--appimage-extract-and-run` |
| "Permission denied" even though it is executable                         | It is on a partition mounted with `noexec` (flash drives, some `/tmp` configurations)     | Copy it to your home folder and run it from there                                                                     |
| It works on one PC and not another                                       | Different architecture (`x86_64` vs. `aarch64`) or FUSE missing                           | Download the version for your architecture                                                                            |
| It does not appear in the menu                                           | An AppImage does not integrate by itself: that is its design                              | See the "Put it in the menu" section                                                                                  |
| It updates itself and I do not want that                                 | Some include automatic updates                                                            | Copy it to a folder without write permissions, or use the version without that support                                |

**How to check whether you have FUSE 2** (if the file exists, it is fine):

```bash
ls /usr/lib/x86_64-linux-gnu/libfuse.so.2
```

---

## Comparison with other ways of installing

|                    | **AppImage**                                                 | **.deb**           | **Flatpak**                 | **Snap**            | **Compile**           |
| ------------------ | ------------------------------------------------------------ | ------------------ | --------------------------- | ------------------- | --------------------- |
| Installation       | None                                                         | `sudo apt install` | `flatpak install`           | `snap install`      | Depends on the program |
| Needs root         | No                                                           | Yes                | No                          | Yes (the first time) | Yes                   |
| Menu entry         | No (you have to add it)                                      | Yes, automatic     | Yes                         | Yes                 | No                    |
| Updates            | Manual                                                       | With `apt`         | With `flatpak`              | Automatic           | Manual                |
| Portable           | **Yes**                                                      | No                 | No                          | No                  | No                    |
| Remove the program | Delete the file                                              | `apt remove`       | `flatpak uninstall`         | `snap remove`       | Difficult             |
| Size               | Larger (carries its dependencies)                            | Smaller            | Quite large                 | Quite large         | Variable              |
| Ideal for          | Trying something, carrying it on a flash drive, not dirtying the system | Actually installing | Isolated desktop apps | Desktop apps | When there is no package |

---

## On this machine (verified)

| Check                | Result                                                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Distribution         | **Debian GNU/Linux 13 (trixie)**, X11 session                                                                                       |
| File manager         | **Thunar** (XFCE) → the steps above are for you                                                                                      |
| FUSE 2               | **Installed** (`libfuse2t64` and `libfuse.so.2` exists) → AppImages work without touching anything                                   |
| Downloads folder     | `~/Descargas` exists (not `~/Downloads`)                                                                                             |
| MarkText             | Installed from the **`.deb` package**, not as an AppImage → it already has a menu entry, so it **does not need anything from this tutorial** |

---

## Links

- What AppImage is and downloads: <https://appimage.org/>
- Official documentation: <https://docs.appimage.org/>
- Application catalog: <https://appimage.github.io/>
- AppImageLauncher: <https://github.com/TheAssassin/AppImageLauncher>
- Gear Lever (Flathub): <https://flathub.org/apps/it.mijorus.gearlever>

---

**Takeaway summary:** download the `.AppImage`, give it execute permission (with the mouse or with `chmod +x`), double-click,
and when you no longer want it, delete it. No installation, no `sudo`, and no trace left behind.
