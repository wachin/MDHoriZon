---
description: "The Ubuntu maintenance commands I use on UbuntuStudio: updating the repository list, upgrading packages and cleaning cached .deb files."
tags:
  - ubuntu
  - apt
  - package management
  - ubuntu studio
alternate: ES/deb/20160528-comandos-de-mantenimiento/ubuntu
---
# Maintenance commands for Ubuntu

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2016/05/comandos-de-mantenimiento-para-ubuntu.html

---

**SUMMARY:**  
The following are the maintenance commands for Ubuntu that I use on UbuntuStudio. And this corresponds to a translation of mine, expanded according to what I consider best to explain it well, and according to what is important to me:  

**Maintenance commands (1)**  

**- Update**  

    sudo apt-get update

Running this command periodically ensures that the repository list "source list" is up to date (this means that the programs you want to install are up to date or that updates get installed). It is the equivalent of "Reload" in Synaptic:  

![](images/image_001.webp)  

**- Upgrade** = Improvement, update, new version (2)

    sudo apt-get upgrade

This command improves, updates or upgrades all installed packages to a new version (depending on whether there are any). It is the equivalent of "Mark all upgrades" in Synaptic (where you then have to click "Apply"):

![](images/image_002.webp)

**- Autoclean**

    sudo apt-get autoclean

This command removes the .deb files (which are the extension of the programs in the Ubuntu repositories) that were already downloaded and installed and that are just sitting there in your system. Depending on your installation and habits, removing these files can mean a large amount of space freed from your hard drive. The path where they are is: /var/cache/apt/archives

**References**

(1) AptGet/Howto - Community Help Wiki

<https://help.ubuntu.com/community/AptGet/Howto>

(2) Translation of the dictionary "English-Spanish Dictionary (Granada University, Spain)", in [GoldenDict](https://www.youtube.com/watch?v=V-eAtKfUVtc)
