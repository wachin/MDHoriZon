---
description: "Tutorial to stop, disable and re-enable systemd services at startup on Ubuntu 16.04 and 18.04 with systemctl."
tags:
  - systemd
  - systemctl
  - services
  - ubuntu
alternate: ES/systemd/20180901-servicios-de-inicio-en-ubuntu/desactivar-o-activar
---
# How to disable (turn off) or enable (turn on) services at startup in Ubuntu 16.04, 18.04

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/09/como-desactivar-servicios-que-no.html

---

Warning, the following post is only for people who know a lot about Linux (Advanced Users); still, please check carefully what you are going to disable so you don't make a mistake, because afterwards something might not work.  

In my case I need to disable some Linux services that are never used on my Laptop. For example, I **DO NOT** have **Bluetooth** on my computer, so I am going to disable that service and others.  

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all its [official derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Mythbuntu](http://www.mythbuntu.org/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu GNOME](http://ubuntugnome.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/)  
- And perhaps on Linux distributions that also use [DEB](https://es.wikipedia.org/wiki/Deb) package management such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [Bodhi](https://distrowatch.com/table.php?distribution=bodhi), [Deepin Linux](https://distrowatch.com/table.php?distribution=deepin), [MX Linux](https://distrowatch.com/table.php?distribution=mx), etc., but I don't really know, because for them to work they have to use "[systemd](https://es.wikipedia.org/wiki/Systemd)"  

**Video:**  

[Watch video on YouTube](https://www.youtube.com/watch?v=V4Z01PK_-1U)

I enter the following command in the terminal to see all the services that are active:  

**VIEW THE STATUS OF ENABLED SERVICES**  

    systemctl list-unit-files --type=service | grep enabled

and it returns the following:

    **wachin@Dell-Inspiron-1750** :~$ systemctl list-unit-files --type=service | grep enabled
    accounts-daemon.service                    enabled 
    anacron-resume.service                     enabled 
    anacron.service                            enabled 
    autovt@.service                            enabled 
    avahi-daemon.service                       enabled 
    binfmt-support.service                     enabled 
    bluetooth.service                          enabled 
    brltty.service                             enabled 
    cron.service                               enabled 
    cups-browsed.service                       enabled 
    cups.service                               enabled 
    dbus-org.bluez.service                     enabled 
    dbus-org.freedesktop.Avahi.service         enabled 
    dbus-org.freedesktop.nm-dispatcher.service enabled 
    dbus-org.freedesktop.thermald.service      enabled 
    display-manager.service                    enabled 
    friendly-recovery.service                  enabled 
    getty@.service                             enabled 
    gpu-manager.service                        enabled 
    lightdm.service                            enabled 
    lm-sensors.service                         enabled 
    network-manager.service                    enabled 
    networking.service                         enabled 
    NetworkManager-dispatcher.service          enabled 
    NetworkManager-wait-online.service         enabled 
    NetworkManager.service                     enabled 
    pppd-dns.service                           enabled 
    resolvconf.service                         enabled 
    rsyslog.service                            enabled 
    snapd.autoimport.service                   enabled 
    snapd.core-fixup.service                   enabled 
    snapd.seeded.service                       enabled 
    snapd.service                              enabled 
    snapd.system-shutdown.service              enabled 
    syslog.service                             enabled 
    systemd-timesyncd.service                  enabled 
    thermald.service                           enabled 
    ufw.service                                enabled 
    unattended-upgrades.service                enabled 
    ureadahead.service                         enabled 
    vboxautostart-service.service              enabled 
    vboxballoonctrl-service.service            enabled 
    vboxdrv.service                            enabled 
    vboxweb-service.service                    enabled 
    whoopsie.service  

**STOP SERVICE**  
Now I enter the following command to stop Bluetooth (because my laptop does not have it, and I am not going to use it either — they sell external USB-type ones that can be used).  

I will stop the service by entering in the terminal:  

    sudo systemctl stop bluetooth.service

**DISABLE SERVICE**  
and now to disable it:  

    sudo systemctl disable bluetooth.service

the terminal returns the following to me:  
![](images/image_001.webp)  
**Note:** If you wish, open this image in another tab so you can see it better.  

**VIEW THE STATUS OF ENABLED SERVICES**  
I enter the command above again:  

    systemctl list-unit-files --type=service | grep enabled

and it no longer appears in the list.  

**STATUS OF A SERVICE**  
or also enter:  

    systemctl status bluetooth.service

and it returns:  
![](images/image_002.webp)  
As you will observe, it says there ". . . . .disabled; vendor preset . . . "  

**VIEW THE ENABLED OR DISABLED STATUS OF ALL SERVICES**  
If you want to know all the statuses of the services, enter:  

    systemctl list-unit-files --type=service

it returns this result to me:  
![](images/image_003.webp)  

**ENABLE SERVICE**  
If you want to enable it again, enter in the terminal:  

    sudo systemctl enable bluetooth.service

and use the commands to verify whether it is enabled.  

**Educational Explanation**  
To understand better, these two commands are the ones needed to disable services; I put them like this so you can understand them better:  

sudo systemctl stop  
sudo systemctl disable  

**REFERENCE.-** I checked the reference but it is in English; there it says that there are some services that can be disabled, but be very careful, something might not work afterwards; it is preferable to test it on a virtual machine:  

Cleaning Up Your Linux Startup Process | Linux.com | The source for Linux information  
<https://www.linux.com/learn/cleaning-your-linux-startup-process>  

Also, according to that reference, it says about the following services:  

**brltty.service** provides support for Braille devices, for example, Braille displays.  

**pppd-dns.service** is a relic of the dark past. If you use dial-up Internet, keep it. Otherwise, you don't need it.  

So I have also disabled them because I don't use them, so I have entered these two commands in the terminal one by one:  

    sudo systemctl disable brltty.service
    sudo systemctl disable pppd-dns.service

You know, let me tell you that I have realized that with this command the service can be disabled; it is not necessary to stop it first and then disable it  

**Final Note:** In a virtual machine such as VirtualBox it is possible to disable more services, but you have to be experimenting; I haven't disabled many yet.  
