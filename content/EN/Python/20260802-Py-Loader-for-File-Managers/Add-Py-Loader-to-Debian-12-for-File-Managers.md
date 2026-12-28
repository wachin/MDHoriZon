---
description: "I found in MX Linux and also in Debian 13 (Trixie) a small launcher called Py-Loader, which lets you run programs written in Python…"
tags:
  - py-loader
  - pyqt
  - debian
  - launcher
alternate: ES/Python/20260802-Py-Loader-para-los-administradores-de-archivos,-añadir/Añadir-Py-Loader-a-Debian-12-para-administradores-de-archivos
---
# Add the **Py-Loader** launcher (Debian versions before 13)

![](images/Portada.webp)

## Add the Py-Loader launcher for Debian 12 to open *.py Python programs with a right click in file managers

I found in MX Linux and also in **Debian 13 (Trixie)** a small launcher called **Py-Loader**, which lets you run programs written in Python directly from the file manager.

Thanks to this launcher, when you right-click on a `.py` file and select **Properties → Open With → Other Application**, the **Py-Loader** option appears, which runs the program using Python 3.

If you are using an older version of Debian and that option does not exist, you can add it manually.

## Create the `Py-Loader.desktop` file

Run:

```bash
sudo nano /usr/share/applications/Py-Loader2.desktop
```

Paste the following content (taken from Debian 13, with the final line added, which makes the launcher correctly registered for the MIME type of Python scripts and improves compatibility with other file managers, without altering how it works):

```ini
[Desktop Entry]
Encoding=UTF-8
Type=Application
Name=Py-Loader
Comment=Launch Python scripts
Exec=python3 %f
Icon=/usr/share/pixmaps/python3.xpm
Terminal=false
NoDisplay=true
Categories=Development;
MimeType=text/x-python;
```

Save the file and exit the editor.

## Assign the launcher to Python files

1. Open **Thunar**.
2. Right-click on any `.py` file.
3. Select **Properties**.
4. Go to the **Open With** tab.
5. Click **Other Application...**.
6. Look for **Py-Loader**.
7. Select it and click **OK**.
8. (Optional) Mark it as the default application for Python files.

From that point on you will be able to open `.py` files directly from the file manager.

## How it works

The launcher simply runs:

```bash
python3 archivo.py
```

That is why it is mainly intended for graphical applications developed with:

* PyQt5
* PyQt6
* PySide2
* PySide6
* GTK for Python
* Tkinter

If the program is a console application, a terminal will not open, since the launcher uses:

```ini
Terminal=false
```

For console scripts it is recommended to run them from a terminal.

## Update the applications database (optional)

On some older versions of Debian it may be necessary to update the applications cache:

```bash
sudo update-desktop-database /usr/share/applications
```

If the command does not exist:

```bash
sudo apt install desktop-file-utils
```

---

### Technical note

The `Py-Loader.desktop` file is a standard **Freedesktop.org** launcher. Its purpose is to associate files of type `text/x-python` with the `python3` interpreter, allowing compatible file managers (such as Thunar, Caja, Nemo or PCManFM) to offer the option of opening Python scripts through this launcher.

---
