---
description: "Use Solaar on Ubuntu, Linux Mint and other distributions to install, configure and invert the Fn key on a Logitech keyboard with a Unifying receiver."
tags:
  - solaar
  - logitech
  - fn key
  - keyboard
  - ubuntu
alternate: ES/Teclado/20180728-tecla-fn-en-logitech/activar-con-solaar
---
# Enable or Disable (Invert or Toggle) the Fn key on Logitech Unifying Receiver keyboards with Solaar on Ubuntu, Linux Mint, etc

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/06/activar-o-desactivar-invertir-o.html

---

I have an external Logitech k400 keyboard and I am tired of having to press the Fn key to make the F1 to F12 keys work  

![](images/image_001.webp)  

The SOLUTION is to install the solaar program to configure my keyboard as needed, since, as you may know, with just one of these Unifying receivers you can connect up to 6 compatible mice and keyboards: <https://www.logitech.com/en-roeu/product/unifying-receiver-usb>  

And if you are a Windows user you will have noticed that on their page there are the [drivers for Windows and MAC](http://support.logitech.com/en_us/software/unifying) and even a [manual](http://support.logitech.com/en_roeu/article/Connect-your-Logitech-keyboard-with-the-Unifying-receiver) but they are not available for Linux; however, there is: [http://pwr.github.io/Solaar/ ](http://pwr.github.io/Solaar/)  

**INSTALLATION:**  
The program is available in the [Ubuntu 16.04, 18.04 repositories](https://packages.ubuntu.com/search?keywords=solaar&searchon=names&suite=all&section=all), put in the terminal:   

    sudo apt-get install solaar

**CONFIGURATION:**  
1.- You need to put the Logitech Unifying Receiver in a USB port of your computer  
![](images/image_002.webp)  
2.- Turn on your external keyboard or similar device  
3.- Turn on your computer  

**PROBLEMS YOU MAY ENCOUNTER:**  
If you do not follow steps 1 to 2 and 3 **in order**, the solaar program will not detect your device, so you will have to close the program and open it again, and then it will detect it.  

Example of when it did not detect it:  
![](images/image_003.webp)  

Click "Quit" to close it and open it again (look for it in your applications launcher or type "solaar" in the terminal). The next image shows it when it is already open:  

![](images/image_004.webp)  

1.- and as you can see, the options are there; the battery status appears there  
2.- Here you can add more devices:  
![](images/image_005.webp)  
3.- This is where the option to invert the Fn key is:  
![](images/image_006.webp)  
That is, when you click it, it is deactivated and inverted: now the F1 to F12 keys will come first, before the multimedia keys  

**REFERENCES:**  
Switch Fn key state  
<https://unix.stackexchange.com/questions/41647/switch-fn-key-state>  
Logitech Unifying   
<https://es.wikipedia.org/wiki/Logitech_Unifying>  
What the FN or Function key is for and how to use it:   
[http://www.abueloinformatico.es/verbasicos.php?id=119&titulo=la_tecla_fn_o_funcion](http://www.abueloinformatico.es/verbasicos.php?id=119&titulo=la_tecla_fn_o_funcion)   

God bless you 
