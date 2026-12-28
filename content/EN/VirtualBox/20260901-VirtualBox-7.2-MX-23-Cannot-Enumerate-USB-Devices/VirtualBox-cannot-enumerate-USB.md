---
description: "When I installed VirtualBox 7.2 on MX Linux 23 (based on Debian 12), I came across a rather strange message when opening the USB configuration of a…"
tags:
  - debian
  - virtualbox
  - usb devices
  - linux
alternate: ES/VirtualBox/20260901-VirtualBox-7.2-MX-23-No-se-puede-enumerar-dispositivos-USB/VirtuaBox-no-se-puede-enumerar-USB
---


# VirtualBox 7.2 error on MX Linux 23 (Debian 12) Cannot enumerate USB devices

![](images/Portada.webp)

When I installed VirtualBox 7.2 on MX Linux 23 (based on Debian 12), I came across a rather strange message when opening the USB configuration of a virtual machine:

> Cannot enumerate USB devices.

Although I had already correctly installed Oracle's extension package (Oracle VirtualBox Extension Pack), VirtualBox kept showing the error and did not allow proper access to the USB devices connected to the machine.

In this article I explain what the problem was and how to fix it.

## The environment used

* MX Linux 23 (Debian 12 base)
* VirtualBox 7.2.8 downloaded from Oracle
* Oracle VirtualBox Extension Pack 7.2.8

## Checking the Extension Pack

The first thing was to check that the extension package was installed correctly:

```bash
VBoxManage list extpacks
```

The output showed:

```text
Extension Packs: 1
Pack no. 0: Oracle VirtualBox Extension Pack
Version: 7.2.8
Usable: true
```

Therefore, the Extension Pack was not the problem.

## The real problem

When reviewing the groups my user belonged to, I ran:

```bash
groups
```

The output was similar to:

```text
wachin lp dialout cdrom floppy sudo audio dip video plugdev users kvm netdev lpadmin vboxsf scanner libvirt sambashare
```

Notice that the group did not appear:

```text
vboxusers
```

That group is essential for VirtualBox to be able to access the host system's USB devices.

## The solution

Add the current user to the `vboxusers` group:

```bash
sudo usermod -aG vboxusers $USER
```

Then I checked that the user had been added correctly:

```bash
getent group vboxusers
```

Result:

```text
vboxusers:x:129:wachin
```

##  Restart

After adding the user to the group, it is mandatory to restart the operating system.

I restarted MX Linux.

When logging back in, VirtualBox stopped showing the message:

> Cannot enumerate USB devices.

And the USB configuration of the virtual machines worked normally again.

---

## Note for users coming from Windows

On Windows it is normally enough to install VirtualBox and the Extension Pack for USB support to work.

On Linux the permissions model is different. Even if the program is correctly installed, the user needs to belong to the `vboxusers` group for VirtualBox to be able to access the USB hardware.

That is why it is common to come across this error after a fresh installation of VirtualBox on Debian, MX Linux, Ubuntu, and other derivative distributions (Linux is safer than Windows)
