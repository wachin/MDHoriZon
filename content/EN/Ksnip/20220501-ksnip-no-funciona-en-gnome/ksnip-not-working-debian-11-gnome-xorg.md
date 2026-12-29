---
description: "Ksnip does not work on Debian 11 GNOME because it uses Wayland; the solution is to log out and log into the GNOME on Xorg session."
tags:
  - ksnip
  - debian 11
  - gnome
  - wayland
  - xorg
alternate: ES/Ksnip/20220501-ksnip-no-funciona-en-gnome/debian-11-con-xorg
---
# ksnip does not work on Debian 11 GNOME: solution is to log into the GNOME session with Xorg

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/05/ksnip-no-funciona-en-debian-11-gnome.html

---

[Ksnip](https://github.com/ksnip/ksnip/releases) does not work for me on Debian 11 GNOME, I installed it and it does not work, but this happened because GNOME uses Wayland and the version of Ksnip I installed is not made to work well there; to solve it, log out and simply, when logging in, choose

**"GNOME on Xorg"**

![](images/image_001.webp)

the version of Ksnip I installed does not work on Wayland, hopefully they will fix it at some point  

God bless you  

**SOURCE:**

**Configuring Xorg as the default GNOME session :: Fedora Docs**  

<https://docs.fedoraproject.org/en-US/quick-docs/configuring-xorg-as-default-gnome-session/>   

**How to Set Custom Screen Resolution in Ubuntu Wayland & Xorg | UbuntuHandbook**  
<https://ubuntuhandbook.org/index.php/2021/05/custom-screen-resolution-ubuntu-wayland-xorg/>

**Add custom resolution and refresh rate when using Wayland/Gnome**  
<https://davejansen.com/add-custom-resolution-and-refresh-rate-when-using-wayland-gnome/>
