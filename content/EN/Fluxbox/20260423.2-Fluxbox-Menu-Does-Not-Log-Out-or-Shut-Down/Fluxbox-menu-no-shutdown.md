---
description: "MX Linux is special because it offers two \"flavors\" or ways of managing the system."
tags:
  - fluxbox
  - mx-linux
  - shutdown
  - systemd
alternate: ES/Fluxbox/20260423.2-El-menú-de-Fluxbox-no-cierra-sesión,-ni-apaga/Menú-fluxbox-no-apaga
---
# Shutdown Configuration in Fluxbox for MX Linux 23 XFCE (SysVinit vs Systemd)

MX Linux is special because it offers two "flavors" or ways of managing the system. When you turn on your computer and see the GRUB menu, you are facing this choice:

1.  **Default option (SysVinit):** It is the traditional one, lightweight and based on simple scripts. It is the classic Unix philosophy.
2.  **Alternative option (Systemd):** It is the modern one, used by most distributions (Ubuntu, Fedora, modern Debian), centralized and faster in parallel booting.

Next, I give you the solution for each philosophy.

---

## OPTION A: MX Linux philosophy (Use SysVinit)
*Recommended if you want to keep your system lightweight, traditional and stable as it comes by default.*

If you like the idea of having a system that does not depend on a giant piece of software, configure Fluxbox to speak the language of SysVinit.

**1. Configure permissions (Sudoers)**
SysVinit requires superuser permissions to shut down, but we do not want to write the password every time.
1. Open a terminal and type:

```bash
sudo visudo
```

2. At the end of the file, add this line (change `wachin` to your user):

```text
wachin ALL = NOPASSWD: /sbin/poweroff, /sbin/reboot, /usr/sbin/pm-suspend
```

3. Save (`Ctrl+O`, `Enter`) and exit (`Ctrl+X`).

**2. Configure the Fluxbox menu**
Edit your `~/.fluxbox/menu` file and use these traditional commands:

```text
 [submenu] (Salir) </usr/share/icons/gnome/16x16/actions/stop.png>
   [exec] (Reiniciar) {sudo /sbin/reboot} </usr/share/icons/gnome/16x16/actions/reload.png>
   [exec] (Apagar) {sudo /sbin/poweroff} </usr/share/icons/gnome/16x16/actions/system-shutdown.png>
   [exec] (Suspender) {sudo /usr/sbin/pm-suspend} </usr/share/icons/gnome/16x16/actions/player_pause.png>
   [exit] (Cerrar Sesión) </usr/share/icons/gnome/16x16/actions/system-log-out.png>
 [end]
```

**Note**: The `pm-suspend` command comes from the `pm-utils` package, which should be installed

*Reload Fluxbox and done. You have a clean and functional system.*

---

## OPTION B: Standard philosophy (Use Systemd)
*Recommended if you prefer full compatibility with internet tutorials and modern power management features.*

If you prefer to use the **(systemd)** option from GRUB, your commands must be the standard ones.

**1. How to boot with Systemd**
*   **Temporary:** When turning on the PC, go to "Advanced options" and select the entry that says "(systemd)".
*   **Permanent:** MX Linux has a tool called "MX Boot Options" in the menu that makes this easier, or you can use the GRUB trick that I explain below so that it always loads this option.

**2. Configure the Fluxbox menu**
If you have logged in with Systemd, you no longer need `sudo` or tricks; the system handles security policies better. Edit your `~/.fluxbox/menu` like this:

```text
 [submenu] (Salir) </usr/share/icons/gnome/16x16/actions/stop.png>
   [exec] (Reiniciar) {systemctl reboot} </usr/share/icons/gnome/16x16/actions/reload.png>
   [exec] (Apagar) {systemctl poweroff} </usr/share/icons/gnome/16x16/actions/system-shutdown.png>
   [exec] (Suspender) {systemctl suspend} </usr/share/icons/gnome/16x16/actions/player_pause.png>
   [exit] (Cerrar Sesión) </usr/share/icons/gnome/16x16/actions/system-log-out.png>
 [end]
```

If it does not work, you may need to do the following:

**3. Configure permissions (Sudoers)**
Systemd may require superuser permissions to shut down, but we do not want to write the password every time.

1. Open a terminal and type:

```bash
sudo visudo
```

2. At the end of the file, add this line (change `wachin` to your user):

```text
wachin ALL = NOPASSWD: /usr/bin/systemctl
```

as shown in the following image:

![](images/01-NOPASSWD-a-usr_bin_systemctl.webp)

3. Save (`Ctrl+O`, `Enter`) and exit (`Ctrl+X`).


---

# TRICK: Make GRUB remember your last choice

So you do not have to go to "Advanced options" every time you want to boot with Systemd or SysVinit, we can tell GRUB to save the last option you selected.

1. Open a terminal and edit the grub configuration:

```bash
sudo nano /etc/default/grub
```

in my case on MX Linux 23 XFCE it shows:

```
GRUB_DEFAULT=0
GRUB_TIMEOUT=5
GRUB_DISTRIBUTOR="$(unset PRETTY_NAME; (. /etc/lsb-release; echo ${PRETTY_NAME:?}) 2>/dev/null || e>
GRUB_CMDLINE_LINUX_DEFAULT="quiet splash"
GRUB_CMDLINE_LINUX=""
```
  
2. On the line that says `GRUB_DEFAULT=0`.
   Comment it out by putting a `#` at the beginning of the line and add these two lines below:
   
```
GRUB_DEFAULT=saved
GRUB_SAVEDEFAULT=true
```

it looks like this:

```
# GRUB_DEFAULT=0
GRUB_DEFAULT=saved
GRUB_SAVEDEFAULT=true
GRUB_TIMEOUT=5
GRUB_DISTRIBUTOR="$(unset PRETTY_NAME; (. /etc/lsb-release; echo ${PRETTY_NAME:?}) 2>/dev/null || e>
GRUB_CMDLINE_LINUX_DEFAULT="quiet splash"
GRUB_CMDLINE_LINUX=""
```

3. Save the file (`Ctrl+O`, `Enter`).
4. Update grub to apply the changes:  

```bash
sudo update-grub
```

**Result:** The next time you boot, the system will start with the option you used last time. If you selected the systemd version, the next time it will boot only with that one. If you want to go back to normal, you select the default one once and that's it.

---

# EDUCATIONAL SECTION: The Battle of the Init Systems

Why are there two ways and why did MX Linux choose SysVinit by default?

## 1. Systemd (The Modern Giant)
It is the de facto standard in the Linux world today.

*   **Philosophy:** "Do everything together". Systemd not only starts the system, it also manages login, the PC name (hostname), the time, the logs and network connections.
*   **Advantages:**
    *   **Speed:** It starts services in parallel (many at once), so booting is very fast on modern computers.
    *   **Compatibility:** Most new software is designed with Systemd in mind. Internet tutorials work on the first try.
    *   **Management:** It is very easy to see the status of the whole system with a single command (`systemctl`).

## 2. SysVinit (The Classic)
It is what MX Linux uses by default. It is the inherited Unix system.

*   **Philosophy:** "Do one thing and do it well". It uses simple (Bash) scripts separated for each task. If the graphics server fails, it does not affect the network one, because they are independent scripts.
*   **Advantages:**
    *   **Transparency:** Everything is text files that you can read and edit. If something fails, it is easy to debug.
    *   **Stability:** It is extremely mature and proven. It does not change constantly.
    *   **Lightness:** It has fewer dependencies and processes running in the background.

# Why did MX Linux choose SysVinit?

It is possible that your intuition about speed is partially right, but with nuances:

SysVinit **is not faster** at booting (in fact, Systemd usually wins there because it launches everything at once). However, SysVinit feels **lighter and "more agile"** once the system is up because it does not have a giant daemon consuming RAM and managing absolutely everything.

MX Linux is aimed a lot at users who want to "resurrect" old computers or who want to have total control.

1.  **Stability above all:** For a production machine or an old PC, having the system always start the same way and be predictable is more valuable than starting 2 seconds faster.
2.  **Debugging:** If something breaks in SysVinit, you open the script and fix it. If something breaks in Systemd, sometimes it is a binary "black box" that is hard to fix.
3.  **Pure Debian tradition:** Before Debian switched to Systemd, it used SysVinit. MX Linux kept that essence.

**In short:**

*   Use **Systemd** if you want convenience, everything to work "out of the box" and to boot as fast as possible.
*   Use **SysVinit** if you want to learn how Linux really works, have a minimalist and stable system, and follow MX Linux's original philosophy.
