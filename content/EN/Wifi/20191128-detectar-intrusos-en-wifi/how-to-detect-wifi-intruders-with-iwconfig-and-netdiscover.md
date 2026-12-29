---
description: "Detect unknown devices connected to your Wi-Fi on Ubuntu or Debian with iwconfig and netdiscover, identifying the router and the phones."
tags:
  - wifi
  - netdiscover
  - iwconfig
  - security
  - ubuntu
alternate: ES/Wifi/20191128-detectar-intrusos-en-wifi/iwconfig-y-netdiscover
---
# How to know if a stranger (trying to steal) is connecting to my Wi-Fi on Ubuntu, Debian, with iwconfig and netdiscover

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/11/como-saber-si-alguien-extranopara-robar.html

---

It is necessary that the computer is connected to the Wi-Fi  

**INSTALL:**  
To install, put in the terminal:  

    sudo apt install netdiscover

then put in the terminal:  

    iwconfig

choose the one that belongs to the Wi-Fi  

in my case it is:  

![](images/image_001.webp)  

wlan0  

now put in the terminal:  

    sudo netdiscover -i wlan0

and the devices will appear:  

![](images/image_002.webp)  

The one that says Samsung (open the image with right click in a new tab) is my phone. If there were another phone connected there it would appear**and it would be a stranger.** The other device is the router  

**Note 1: I have maximized the terminal so that when the command is entered everything appears**  

**Note 2:** If you have a phone and you are using that same Wi-Fi, you must use it watching YouTube or looking something up on the internet or using an app that uses the internet; this is because if you don't, it will not appear in the list of devices  

**Source:**  

**Finding IP addresses**  
<https://www.aircrack-ng.org/doku.php?id=find_ip>  
