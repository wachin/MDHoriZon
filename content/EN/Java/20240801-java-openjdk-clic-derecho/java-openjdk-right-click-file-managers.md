---
description: "Create a java.desktop launcher to open .jar files with right-click in file managers on Debian 12 and derivatives, with the Papirus theme."
tags:
  - java
  - openjdk
  - debian
  - file managers
  - papirus
alternate: ES/Java/20240801-java-openjdk-clic-derecho/administradores-archivos
---
# How to integrate Java  OpenJDK with right-click in file managers

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-integrar-java-openjdk-con-clic-derecho-en-los-administradores-de-archivos.html

---

I am using Debian 12 (this tutorial should work on Debian-based Linux operating systems and maybe others. In contrast, on MX Linux the option does appear) and I have installed java with "sudo apt install default-jre", and to launch java applications I put in the terminal, for example: java -jar miapp.jar, but I want to open them with right-click in the file managers and the option does not appear. To solve it I must create a launcher

![https://github.com/wachin/Facilitar-el-Software-Libre/blob/main/Tutoriales/Java/Integrar%20Java%20en%20los%20administradores%20de%20archivos%20con%20clic%20derecho/vx_images/01-Clic-derecho-habilitado-abrir-app-java-en-administrador-de-archivo.png?raw=true](images/image_001.webp)

## Creating the launcher with nano

Put in the terminal:

    sudo nano /usr/share/applications/java.desktop

copy the following content:

    [Desktop Entry]
    Encoding=UTF-8
    Name=Java
    Comment=Java Virtual Machine
    Exec=java -jar
    Icon=java
    Terminal=false
    Type=Application
    NoDisplay=true
    Categories=Applications;
    MimeType=application/x-java-archive;application/x-jar;

and paste it into nano with "Ctrl + V"

**Save the file in nano**: ─ Press Ctrl + O (Control and O at the same time) to save the changes. ─ nano will ask you for confirmation of the file name; press Enter to confirm writing to the file: /usr/share/applications/java.desktop

**Note**: Nano abbreviates CTRL as ^, so CTRL + O is the same as:

^O

and in nano it appears like this:

^O Write Out

so to save, press:

CTRL + O

and a message will appear that says something like:

File Name to Write: /usr/share/applications/java.desktop

and press ENTER

**Close nano**: ─ Press Ctrl + X (Control and X at the same time) to exit the nano editor.

**Note**: Nano abbreviates CTRL as ^, so CTRL + X is the same as:

^X

and in nano it appears like this:

^X Exit

which is for Exit

## Papirus icon theme

I also must use the icon theme:

Papirus

<https://github.com/PapirusDevelopmentTeam/papirus-icon-theme>

**Note**: It is in the MX Linux repositories

This theme has the java icons in:

    /usr/share/icons/Papirus/16x16/apps/java.svg
    /usr/share/icons/Papirus/16x16/apps/java.svg
    /usr/share/icons/Papirus/22x22/apps/java.svg
    /usr/share/icons/Papirus/24x24/apps/java.svg
    /usr/share/icons/Papirus/32x32/apps/java.svg
    /usr/share/icons/Papirus/48x48/apps/java.svg
    /usr/share/icons/Papirus/64x64/apps/java.svg

that is why in the java.desktop file, on the Icon= line, it is java. And that is how right-click will be enabled in the file managers

God bless you
