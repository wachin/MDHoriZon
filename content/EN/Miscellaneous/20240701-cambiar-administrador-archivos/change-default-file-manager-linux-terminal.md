---
description: "Guide to check and change the default file manager on Linux from the terminal using xdg-mime and .desktop files."
tags:
  - file manager
  - xdg-mime
  - terminal
  - desktop files
  - nautilus
alternate: ES/Varios/20240701-cambiar-administrador-archivos/predeterminado-por-terminal
---
# How to Change the Default File Manager in Linux from the Terminal

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-cambiar-el-administrador-de-linux-desde-la-terminal.html

---

The following entry is a translation and expansion of:

[https://www.adamsdesk.com/posts/change-default-linux-file-manager/](https://draft.blogger.com/blog/post/edit/8761056917308551623/8816026536907223517#)

![](images/image_001.webp)

Changing the default file manager on Linux depends on the desktop environment you are using.. It is a fact that not all Linux users want to use the same file manager and want to change the default file manager. However, other users may be happy with their file manager but experience the problem that directories do not open in the desired file manager. In any case, these situations can be easily remedied. First let's start by explaining a few things before changing the default manager.

## File Association

An application is associated with files or content through what is called a MIME type, also known as a media type. When an application is installed, MIME types are configured automatically and updated when a software update is applied. Think of it as a map that gives the system instructions on which program opens a particular file. In the case of the file manager, the MIME type is called “inode/directory”. Any application configured as default that is associated with this MIME type will open as the file manager even if the application itself is not really a file manager. Applications known to be configured as the file manager can be [Audacious](https://translate.google.com/website?sl=es&tl=en&hl=es&client=webapp&u=https://audacious-media-player.org/) , [VSCodium](https://translate.google.com/website?sl=es&tl=en&hl=es&client=webapp&u=https://github.com/VSCodium/vscodium) , [Kitty](https://translate.google.com/website?sl=es&tl=en&hl=es&client=webapp&u=https://sw.kovidgoyal.net/kitty/) , etc.

## What Is a Desktop Entry File?

A way to integrate an application into the menus of a Linux desktop environment that follows the XDG desktop menu standard specification. Think of these files as a shortcut that provides all the information needed to run smoothly.

## Find the Default File Manager

To determine the default file manager, run the following command.

    $ xdg-mime query default inode/directory  
    codium.desktop

## Change the Default File Manager

To change the default manager, you must know what the desktop entry file is called. Desktop entry files are generally stored in a couple of locations on a Linux system, “~/.local/share/applications/” for user-specific applications and “/usr/share/applications/” or “/usr/local/share/applications/” for applications installed system-wide. Try to locate the application name by browsing each of the listed directories or by searching using the `find` command.

Below is an example of a search for GNOME Files (nautilus) files inside the “/usr/share/applications/” directory.

    $ find /usr/share/applications/ -iname "*nautilus*"  
    /usr/share/applications/nautilus-autorun-software.desktop  
    /usr/share/applications/org.gnome.Nautilus.desktop

The following example command will set GNOME Files (nautilus) as the default file manager:

    $ xdg-mime default org.gnome.Nautilus.desktop inode/directory

To verify whether the change worked, you can run the following command:

    $ xdg-mime query default inode/directory  
    org.gnome.Nautilus.desktop

This search can also be done manually, by going from a file manager to the path:

/usr/share/applications/ 

![](images/image_002.webp)

I found the desktop file by searching for the word: dolphin

## Commands to switch to the following file managers

Below are the commands for the best-known file managers and how to change them to be the default ones:

─ **Nautilus**

     xdg-mime default org.gnome.Nautilus.desktop inode/directory

─ **Dolphin**

     $ xdg-mime default org.kde.dolphin.desktop inode/directory

─ **Double Commander**

     $ xdg-mime default doublecmd.desktop inode/directory

─ **GNOME Commander**

     $ xdg-mime default org.gnome.gnome-commander.desktop inode/directory

─ **Krusader**

     $ xdg-mime default org.kde.krusader.desktop inode/directory

─ **Thunar**

     $ xdg-mime default thunar.desktop inode/directory

─ **Caja**

     $ xdg-mime default org.mate.caja.desktop inode/directory

─ **Nemo**

     $ xdg-mime default nemo.desktop inode/directory

─ **PCManFM**

     $ xdg-mime default pcmanfm.desktop inode/directory

─ **Thunar**

    $ xdg-mime default thunar.desktop inode/directory

─ **Midnight Commander**

For Midnight Commander, which is a command-line file manager, it is not common to set it as the default file manager to handle folders graphically. However, if you want to set it, first make sure you have a suitable `.desktop` file for Midnight Commander. If you do not have one, you can create one as follows:

1.) Create a file named `mc.desktop` in `~/.local/share/applications/` (or `/usr/share/applications/` for all users):

    [Desktop Entry]  
    Name=Midnight Commander  
    Comment=File Manager  
    Exec=mc  
    Icon=utilities-terminal  
    Terminal=true  
    Type=Application  
    Categories=System;FileTools;FileManager;

2.) Then, use the following command:

    $ xdg-mime default mc.desktop inode/directory

─ **nnn** Do the same for nnn

    $ xdg-mime default nnn.desktop inode/directory

With these commands you can set the file manager you prefer as the default on your Linux system.
