---
description: "Connect a Yamaha PSR-E333 keyboard to Muse 2.2.1 and Qsynth in UbuntuStudio 16.04 using QjackCtl and a2jmidid to record MIDI."
tags:
  - muse
  - qsynth
  - yamaha keyboard
  - midi
  - ubuntustudio
alternate: ES/Muse/20171128-conectar-teclado-yamaha-y-qsynth/muse-221
---
# Connect Yamaha PSR-E333 Keyboard and Qsynth to Muse 2.2.1 in UbuntuStudio 16.04

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2017/11/conectar-teclado-yamaha-psr-e333-y.html

---

**SUMMARY:**  
I have a [Yamaha PSR-E333](http://es.yamaha.com/es/products/musical-instruments/keyboards/digitalkeyboards/portable_keyboards/psr-e333/)(1) keyboard and I want to record in MIDI something I am playing. Here is the solution using [UbuntuStudio 16.04](http://ubuntustudio.org/download/)(2)  

**Install Muse 2.2.1 in UbuntuStudio 16.04 (3)**  
download and install:  

32-bit:  
<https://launchpad.net/~kxstudio-debian/+archive/ubuntu/gcc5/+files/muse_2.2.1-2kxstudio2v5_i386.deb>  

or:  

64-bit:  
<https://launchpad.net/~kxstudio-debian/+archive/ubuntu/gcc5/+files/muse_2.2.1-2kxstudio2v5_amd64.deb>  

**Connect the PSR-E333 Keyboard to the laptop and to Muse**  

**- Activate QjackCtl, click on Play  

- Open Qsynth and load a SoundFont  
- With a printer-type USB cable, connect the Keyboard to the laptop (or desktop PC):  
![](https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/USB_extender_cable.jpg/800px-USB_extender_cable.jpg)  
Image (4)  

- Launch a2jmidid (it comes already installed in UbuntuStudio 16.04) from the applications launcher by pressing "Alt + F2  

![](images/image_002.webp)  

- Open Muse and add a MIDI track  

![](images/image_003.webp)  

**Note:** In these images I had already added an audio track beforehand with a worship song called [Eres Todopoderoso](https://youtu.be/GoYjaFZYvzM) (what happened is that I put it there to listen to it and work out a track at the same time)  

Click on the MIDI you added under "Port":  

![](images/image_004.webp)  

**There create a Jack connection  

![](images/image_005.webp)  

in the input route put a2jmidid:  

![](images/image_006.webp)  
it will be marked with a check mark:  

![](images/image_007.webp)  

in the output route put FLUID synth  

![](images/image_008.webp)  

Click Apply, and a window will appear, click yes, and OK:  

![](images/image_009.webp)  

then in QjackCtl in the Connections tab in the "ALSA" tab you must connect them so that they look like this:  

- ALSA Output Port "**Midi Through Port-0** " to "**Synth input port** "  

![](images/image_010.webp)  

- ALSA Input Port "**Midi Through Port-0** " to "**DigitalKBD MIDI** "  

![](images/image_011.webp)  

**Note:** You will notice that I did not put some numbers, for example there it says "**0:Synth input port (2317:0)** " and I did not put it like that but rather like this: "**Synth input port** ", what happens is that these numbers can vary from computer to computer, but you must understand the principles, which do not change  

**References:**  

PSR-E333 - Portable Keyboards - Yamaha - Spain(1)  
<http://es.yamaha.com/es/products/musical-instruments/keyboards/digitalkeyboards/portable_keyboards/psr-e333/>  

Download Ubuntu Studio « Ubuntu Studio(2)  
<http://ubuntustudio.org/download/>  

muse won't run - LinuxMusicians (3)  
[https://linuxmusicians.com/viewtopic.php?f=47&t=14618&sid=14f5381d8a6e092dbcea7de8391433c3](https://linuxmusicians.com/viewtopic.php?f=47&t=14618&sid=14f5381d8a6e092dbcea7de8391433c3)  

USB 2.0 Printer Cable (4)  
[http://tiendasenlinea.webcindario.com/cart/index.php?route=product/product&manufacturer_id=37&product_id=106](http://tiendasenlinea.webcindario.com/cart/index.php?route=product/product&manufacturer_id=37&product_id=106)  

What Is the Difference Between a USB Type A Connector and a Type B Connector? - National Instruments (5)  
<http://digital.ni.com/public.nsf/allkb/5EC79A373FA6F19786257D9E0055D93F>  

File:USB extender cable.jpg - Wikimedia Commons  
<https://commons.wikimedia.org/wiki/File:USB_extender_cable.jpg>  
