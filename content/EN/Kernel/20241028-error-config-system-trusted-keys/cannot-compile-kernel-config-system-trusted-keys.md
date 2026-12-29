---
description: "Fix the error that prevents compiling the Linux Kernel by editing the CONFIG_SYSTEM_TRUSTED_KEYS line in the .config file and emptying the quotes."
tags:
  - linux kernel
  - kernel compilation
  - config_system_trusted_keys
  - gedit
alternate: ES/Kernel/20241028-error-config-system-trusted-keys/compilacion-kernel
---
# I cannot compile the Linux Kernel because there is a line of text in CONFIG_SYSTEM_TRUSTED_KEYS that does not allow it

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/No-puedo-compilar-el-Kernel-Linux-pues-hay-una-linea-de-texto-en-CONFIGSYSTEMTRUSTEDKEYS-que-no-lo-permite.html

---

I have a couple of posts about how to compile a [Kernel](https://facilitarelsoftwarelibre.blogspot.com/search/label/Kernel); if you are compiling one and this happens to you, keep reading

In the Kernel source code folder, show the hidden files in your file manager and open the file:

.config

with a text editor such as Gedit and look for the line:

CONFIG_SYSTEM_TRUSTED_KEYS

like this:   

![](images/image_001.webp)

and delete what is to the right inside the quotes and it should look like this:

![](images/image_002.webp)

and save the file and close the text editor, and continue with the compilation  
