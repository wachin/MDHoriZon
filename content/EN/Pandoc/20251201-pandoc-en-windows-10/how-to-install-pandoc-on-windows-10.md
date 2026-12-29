---
description: "Install pandoc on Windows 10 by downloading the MSI installer and restarting Cmd, PowerShell and Git Bash so the pandoc command is recognized."
tags:
  - pandoc
  - windows 10
  - installation
  - git bash
  - powershell
alternate: ES/Pandoc/20251201-pandoc-en-windows-10/instalar-pandoc
---
# How to install pandoc on Windows 10

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2025/12/como-instalar-pandoc-en-windows-10.html

---

Go to the Web page:

<https://pandoc.org/installing.html>

![](images/image_001.webp)

there are the Windows and Mac versions (for Linux it is easy to install from the terminal with sudo apt install pandoc):

![](images/image_002.webp)

I download the msi, which is installable

only you have to be patient: once it is downloaded, when you click the file you can do it from the browser where the downloads are shown or from the Windows Explorer, just double-click it once 

![](images/image_003.webp)

follow the installation steps

![](images/image_004.webp)

there it says:

You need to restart Cmd/Powershell Windows before using it

this means:

You must restart Cmd/Powershell Windows before using it

That is, if you had Cmd/Powershell open and also [Git Bash](https://washingtonindacochea.blogspot.com/2025/09/instalar-git-en-windows-para-usar-un-repositorio-de-linux.html), you must restart it, that is, close it and open it again so that it is recognized:

![](images/image_005.webp)

there in the image above I put (after restarting Git Bash):

pandoc --version

God bless you
