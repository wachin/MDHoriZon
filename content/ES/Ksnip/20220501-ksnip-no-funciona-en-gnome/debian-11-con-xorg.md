---
description: "Ksnip no funciona en Debian 11 GNOME porque usa Wayland; la solución es cerrar sesión y entrar en la sesión GNOME con Xorg."
tags:
  - ksnip
  - debian 11
  - gnome
  - wayland
  - xorg
alternate: EN/Ksnip/20220501-ksnip-no-funciona-en-gnome/ksnip-not-working-debian-11-gnome-xorg
---
# ksnip no funciona en Debian 11 GNOME solución entrar en la sesión GNOME con Xorg

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2022/05/ksnip-no-funciona-en-debian-11-gnome.html

---

[Ksnip](https://github.com/ksnip/ksnip/releases) no me funciona en Debian 11 GNOME, pues lo instalé y no funciona, pero esto pasó porque GNOME usa Wayland y la versión de Ksnip que instalé no está hecha para funcionar bien allí, para solucionarlo cerrar sesión y simplemente al iniciar sesión elegir

**"GNOME en Xorg"**

![](images/image_001.webp)

la versión de Ksnip que instalé no funciona en Wayland, esperemos que en algún momento lo solucionen  

Dios les bendiga  

**FUENTE:**

**Configuring Xorg as the default GNOME session :: Fedora Docs**  

<https://docs.fedoraproject.org/en-US/quick-docs/configuring-xorg-as-default-gnome-session/>   

**How to Set Custom Screen Resolution in Ubuntu Wayland & Xorg | UbuntuHandbook**  
<https://ubuntuhandbook.org/index.php/2021/05/custom-screen-resolution-ubuntu-wayland-xorg/>

**Add custom resolution and refresh rate when using Wayland/Gnome**  
<https://davejansen.com/add-custom-resolution-and-refresh-rate-when-using-wayland-gnome/>
