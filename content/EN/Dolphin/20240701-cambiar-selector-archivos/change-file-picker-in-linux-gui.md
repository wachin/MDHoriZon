---
description: "How to make Firefox, gedit and other GTK applications use the KDE (Dolphin) file picker on Linux via GTK_USE_PORTAL and xdg-desktop-portal."
tags:
  - kde
  - dolphin
  - gtk
  - file picker
  - xdg-desktop-portal
alternate: ES/Dolphin/20240701-cambiar-selector-archivos/gui-de-programas
---
# How do I change this file picker? in the GUIs of Linux programs

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-cambio-este-selector-de-archivos.html

---

The following is a translation of (I am still trying to fully understand the whole solution):

**Kubuntu 18.10 - How do I change this file picker?**

<https://askubuntu.com/questions/1150404/kubuntu-18-10-how-do-i-change-this-file-picker>

I am using Kubuntu 18.10 and I have the default file manager, _Dolphin_, set up quite well with servers, bookmarks, etc. in the sidebar.

Now, every time I want to open a file or folder from a program, this file picker opens:

Now, many programs open this file/folder picker instead of the _Dolphin_ file picker:

![](images/image_001.webp)

**EDIT**: This happens, for example, in _Sublime Text_ and _Firefox_. The preinstalled programs (for example, _Spectacle_ or _Kate_ ) seem to show a _Dolphin_ file picker!

Is there any way to replace this with the _Dolphin_ file picker, or at least include my bookmarks, etc. in this program?

You want applications to use the KDE file selection dialog so it can have an appearance that matches Dolphin's.

As you have seen, native applications such as Spectacle do conform, but others do not. This is probably because the non-conforming applications are GTK-based and use the GTK file selection dialog: 

**Firefox uses the GTK file selection dialog by default**

![](images/image_002.webp)

For Firefox, which is a GTK application, to use the KDE file selection dialog, start it from a terminal like this:

    GTK_USE_PORTAL=1 firefox

Now you will see 

![](images/image_003.webp)

Similarly, you can make _gedit_ and other GTK applications use the KDE file selection dialog. 

This is what you will see with `GTK_USE_PORTAL=1 gedit`: 

![](images/image_004.webp)

* * *

If you are sure you want to consistently use the KDE file selection dialog, you can add `export GTK_USE_PORTAL=1` at the end of _~/.profile_. After logging out and logging back in, all applications will use the KDE file selection dialog.

Keep in mind that the following two packages should be present on your system:

-. xdg-desktop-portal-kde -. xdg-desktop-portal

## The problem

Most GTK-based applications (such as Firefox) will open the GTK ("Nautilus") file picker by default, regardless of the current desktop environment.

## The solution (temporary)

However, most GTK applications support using xdg desktop portals. As a prerequisite, make sure you have the packages `xdg-desktop-portal` and `xdg-desktop-portal-kde` installed and updated. To check whether a GTK application supports desktop portals, run it from the console with the `GTK_USE_PORTAL=1` environment variable set. For example, to start Firefox and test the file picker, run `GTK_USE_PORTAL=1 firefox` from your command line. **If an application still uses Nautilus even when started this way, it uses a GTK version that does not support the environment variable or desktop portals.** In this case you can't do anything but wait for the program to be open source and for you to be able to fix it yourself. There is [another alternative](https://translate.google.com/website?sl=en&tl=es&hl=es&client=webapp&u=https://superuser.com/questions/944119/replace-gtk-file-dialog-with-alternative/1373504%231373504), but it is very complicated and I would not recommend it.

## Permanent solution

For all applications to start with the environment variable set, create a KDE session environment variable (see [the KDE UserBase wiki](https://translate.google.com/website?sl=en&tl=es&hl=es&client=webapp&u=https://userbase.kde.org/Session_Environment_Variables) as a reference):

1.) Make sure you have installed `xdg-desktop-portal` and `xdg-desktop-portal-kde` 2.) Make sure the path `$HOME/.config/plasma-workspace/env` exists

    $ mkdir -p $HOME/.config/plasma-workspace/env

1.) Create a new `.sh` file in the directory, with any name and content. `export GTK_USE_PORTAL=1` KDE will run any `.sh` script found in that directory at startup and will keep the environment variables set in them.

    $ echo "export GTK_USE_PORTAL=1" >> $HOME/.config/plasma-workspace/env/gtk_use_portal.sh

1.) Restart/Log out and log back in

**Keep in mind that this will only work while you are using a KDE session.** If you switch to a Gnome session, the environment variable obviously will not be set by KDE and all applications will return to their default value.

### Why not `.profile`?

Most of the solutions I found online recommend setting the permanent environment variable in the `.profile` file. While this works for Flatpak applications, it does not seem to work for native applications (as of today). Setting it as a KDE session environment variable also works for most native applications (if they support it).
