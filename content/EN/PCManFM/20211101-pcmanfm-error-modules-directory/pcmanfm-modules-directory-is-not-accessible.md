---
description: "Fix the pcmanfm error 'modules directory is not accessible' on 32-bit MX Linux 21 by installing libfm-modules and libfm-tools."
tags:
  - pcmanfm
  - libfm
  - mx linux
  - debian
alternate: ES/PCManFM/20211101-pcmanfm-error-modules-directory/mensaje-en-terminal
---
# pcmanfm message from the terminal: modules directory is not accessible

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/pcmanfm-dice-modules-directory-is-not-accessible.html

---

This happens on 32-bit MX Linux 21 and the same could happen on other Debian-based Linux distributions:  

![](images/image_001.webp)

the solution is to install the following:

    sudo apt install libfm-modules libfm-tools

**REFERENCES**

Types_of_plugins_supported_by_LibFM  
<https://wiki.lxde.org/en/Extension_modules_for_LibFM#Types_of_plugins_supported_by_LibFM>  
