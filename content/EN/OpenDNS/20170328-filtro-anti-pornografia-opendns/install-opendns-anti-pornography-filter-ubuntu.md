---
description: "Step-by-step guide to set up OpenDNS as an anti-pornography filter on Ubuntu 16.04 and 18.04 with ddclient, DNS-O-Matic and a dynamic IP."
tags:
  - opendns
  - anti-pornography filter
  - ubuntu
  - dns
  - ddclient
alternate: ES/OpenDNS/20170328-filtro-anti-pornografia-opendns/ubuntu-1604-1804
---
# Install the OpenDNS Anti-pornography filter on Ubuntu 16.04, 18.04

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2017/09/configurar-opendns-en-la-computadora-en.html

---

When you are looking for something on the internet, sometimes a window pops up that you never wanted to open (pop up or [pop-up window](https://es.wikipedia.org/wiki/Ventana_emergente)) and sometimes these contain pornography, and sometimes you can look bad if you are with some people who are also looking at the monitor.  
Some years ago a Ubuntu user asked me if I knew how to make OpenDNS work on Ubuntu, since he had children and he wanted to set up an anti-pornography filter; I told him that I didn't know but that I was going to find out how to do it, and so I did. Here it is, and if that user ever comes across this tutorial, greetings:  

**Works on**  
Ubuntu 16.04, 18.04, and other [official flavours](https://www.ubuntu.com/download/flavours). In addition, it is possible that the instructions given here may help users of other Linux operating systems make it work there  

**REQUIREMENTS:**  

**1.) Operating system that uses systemd.- Ubuntu 16.04 and 18.04 + use [systemd](https://lignux.com/la-polemica-systemd/), this tutorial is only for Linux operating systems that use it.**  

**2.) Dynamic IP.-** This tutorial is for configuring OpenDNS for an internet service with a Dynamic IP; go to this link so you can check it:  

<http://windowsespanol.about.com/od/RedesYDispositivos/f/IP-Fija-IP-Dinamica-DHCP.htm>  
if you cannot understand this step, ask for help from a friend who knows something about computing.  

**3.) Create a free account on OpenDNS** on Ubuntu, follow these steps:  

<https://facilitarelsoftwarelibre.blogspot.com/2017/05/como-crear-una-cuenta-de-opendns.html>  

**Note**: Copy your username and password and have them ready at hand.  

**INSTRUCTIONS**  
**Configuring OpenDNS.-** You must log in to the control panel (Dashboard = Control panel):  

<https://dashboard.opendns.com/>  

Login example (there I have put my username, which is my email, and my password):  

![](images/image_001.webp)  

Now there click on SETTINGS:  

![](images/image_002.webp)  

There you must add the NETWORK  

![](images/image_003.webp)  

You will give it a name, better without spaces and short  

![](images/image_004.webp)

**Note**: Yes, it is dinamyc must be checked  

and it will tell you that it is already added, "network successfully added":  

![](images/image_005.webp)  

**Note:** As you will have noticed, now your Network has a name (LABEL), mine is "wachin".  

Now you must close that page, and go again to  

<https://dashboard.opendns.com/>  

and click on SETTINGS and select the created NETWORK:  

![](images/image_006.webp)  

and it appears by default like this:  

![](images/image_007.webp)  

Now you must configure the OpenDNS options:  

![](images/image_008.webp)  

Where:  

1. It is the default option, translation: "Web content filtering"  
2. It is the option I have chosen (choose the one you need. If you like, you can Customize it as "Custom" to your taste). I don't put "High" because there it blocks Facebook, Youtube, Drobpox (even the Application I have installed on Ubuntu), and others, so just with the "Moderate" option  
3. It is where you must click to see in more detail everything that filter blocks:  
![](images/image_009.webp)  

4. This button is to apply and make the changes take effect (**don't forget to click it at the end of your selection**). It will also show you a small message telling you that in three minutes your configuration will take effect  

**Note**: I only put "Moderate" because if I put "High" it even blocks Dropbox for me, that is, the program no longer syncs with the web, and it also blocks other sites I use. It's fine on Moderate  

**OPENDNS FILTER MANAGEMENT**  
Right there further down OpenDNS has the possibility of adding sites so they are not blocked; this is on this same page further down:  

![](images/image_010.webp)  

As you will see, there I have set the "Always block" option instead of the one that comes by default, and I have written, following these steps:  

1. I have set "Always block"  
2. I have written there the site I want not to be blocked  
3. Then I have clicked the "ADD DOMAIN" button  
4. It is already added  

**Note:** If you no longer want it, you can select it and delete it by clicking that "DELETE" button.  

Now you must click on "SETTINGS" again  

![](images/image_011.webp)  

**ENABLE DYNAMIC IP (in case it is not checked)**  
Go to the "Advanced settings" option (in Spanish "Ajustes Avanzados")  

![](images/image_012.webp)  

There check "Dinamic IP Update" (in Spanish: "Actualización de IP dinámica") and click the "APLLY" button  

![](images/image_013.webp)  

it should look like this:  

![](images/image_014.webp)  

Click on "**APPLY** "  

and that's it, OpenDNS is now configured.  

**4. CREATE AN ACCOUNT ON "DNS-O-Matic"**  
Go to:  

<https://www.dnsomatic.com/account/>  

Log in with your same OpenDNS credentials that I told you to have ready. In the following image I have written them:  

![](images/image_015.webp)  

and click on "**Sign In** "  

Now click on Add a service:  

![](images/image_016.webp)  

It will appear like this; there you must select a service:  

![](images/image_017.webp)  

I select OpenDNS  

![](images/image_018.webp)  

It will look like this and you must click on "**Update Account Info** ":  

![](images/image_019.webp)  

This is to sync the OpenDNS control panel configuration with DNS-O-Matic  

![](images/image_020.webp)  

Done, now you can close that page (but don't "sing-out").  

**5. Configure OpenDNS in the Operating System**  
You must have resolvconf and gedit installed:  

    sudo apt-get install resolvconf gedit

**Note:** resolvconf may already be installed on your operating system  

Put in the terminal:  

    sudo gedit /etc/resolvconf/resolv.conf.d/head

and add this text:  

nameserver 208.67.222.222  
nameserver 208.67.220.220  

it should look like this:  

![](images/image_021.webp)  

save and close  

**6. Install ddclient**  

    sudo apt-get install ddclient

`  
`

this window will appear :  

![](images/image_022.webp)  

click Enter, and then this one:  

![](images/image_023.webp)  

click Enter, and then Enter again and then another one (it will tell you the list is empty and other things) again until you reach the end, press the down arrow, straight until you reach the end and continue the installation until the terminal turns black again. This is so because right now we are not going to configure anything, but later  

**7. Back up the program's configuration file**  
put in the terminal  

    sudo cp /etc/ddclient.conf /etc/ddclient.conf.bak

`and then put:`

``  

    sudo gedit /etc/ddclient.conf

` `   

``it will appear like this:``

` `   

``  
``

` `   

``[![](images/image_024.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi_FtgRkfuuo3BcL5mhj6Z0nCE3nWPTYcneTfos_8NvIPj-GabQVWSnWZ5h-UDA85rJ1DWLJ2S9EdoI5WIdPTU3sXHYoCLQtgUdLDjSqGsEnntogi8zv8040dFA9tr9kcureeu9SnprgSo/s1600/Selecci%25C3%25B3n_067.png)``

` `   

``  
``

` `   

``you must delete everything that is there and put this instead of that:``

` `   

````

` `   


```
`   

    # Configuration file for ddclient generated by debconf
    #
    # #
    # # OpenDNS.com account-configuration
    # #
    daemon=1800
    syslog=yes
    pid=/var/run/ddclient.pid
    ssl=yes
    use=web, web=myip.dnsomatic.com
    server=updates.dnsomatic.com
    protocol=dyndns2
    **login** =nombre-de-usuario-OpenDNS
    **password** ='su-password-OpenDNS'
    all.dnsomatic.com

`` ``

` `   

````Put your OpenDNS details there in **login** and **password** , save and close:``

` `   


``  
``

` `   


``[![](images/image_025.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgdGHoyLHxDyuxGWYqpqCEQOiwdnDyiuOn27q-JMhgHWpa6iU6Vkddxkn2g9-6o0avQeYoInU-L3jOTy23OxK3uihx-i_LEuuExDP-V-jnLoSywfPGrpqs8brnqhYKjUBxX0vDz-HqcMAI/s1600/Selecci%25C3%25B3n_068.png)``

` `


**Explanation with little arrows:**  
**  
******  
[![](images/image_026.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhbQuxdT6lgtHR4f_oqeWKd63rEKJn_yx6kQ_dmUOFhPcB2IHiI3eBA0-VqPcqck3PlAgLv_fkWv_8zGl8pxA4Et9182zvJa2QFzXnEFtbDo6S94Nb4_UxxcSa9nU76GBapI5palimC1tA/s1600/Selecci%25C3%25B3n_069.png)  
**  
****Note:** If you notice below login and password there is "all.dnsomatic.com", which is the account we created above.  
**  
****8 – Get OpenDNS and DDclient running on your Ubuntu computer**  

put in the terminal and press Enter:  




    sudo systemctl enable ddclient && sudo systemctl start ddclient && sudo systemctl status ddclient


Wait about 3 minutes and Restart the Computer.  

Done, OpenDNS is now working on a Dynamic IP that updates frequently and changes address  


**IMPORTANT:**  
This tutorial should be reinforced by using the following: "[How to block pornographic sites, malware, spams, statistics & trackers, advertising (Adds), viruses, by adding a blacklist of sites to the hosts file on Linux (without extensions for Web Browser)](https://facilitarelsoftwarelibre.blogspot.com/2019/08/como-bloquear-los-sitios-pornograficos.html)"  


God bless you   


**REFERENCES, IN ORDER OF IMPORTANCE (ADAPTED FOR UBUNTU 16.04, 18.04):**  

How To Make Changes In resolv.conf Permanent in Ubuntu [Quick Tip] - It's FOSS  

<https://itsfoss.com/resolvconf-permanent-ubuntu/>  

Sync dynamic IP with openDNS service via ddclient - Manjaro Linux  
<https://wiki.manjaro.org/index.php?title=Sync_dynamic_IP_with_openDNS_service_via_ddclient>  

Configure OpenDNS on your Ubuntu Computer through DDclient in just 6 steps – Tutorial | Computer Borders  
<https://galigio.org/2016/01/22/opendns-on-ubuntu/>  

dns - How to configure OpenDns - Ask Ubuntu  
<https://askubuntu.com/questions/48568/how-to-configure-opendns>  

DNS-O-Matic Documentation: ddclient  
<https://dnsomatic.com/wiki/ddclient>  

How to setup DDClient - Dynamic DNS IP Updater for Ubuntu - YouTube  
<https://www.youtube.com/watch?v=iuDCuUEmKF4>  

How to protect ourselves with a DNS Firewall - Hijos Digitales  
<https://www.hijosdigitales.es/es/2016/09/protegernos-firewall-dns/>  
<https://www.hijosdigitales.es/wp-content/uploads/2016/09/openDNS10.jpg>  

Anti-Pornography Filter  
<https://sabialibertad.org/filtro-contra-pornografia/>  

OpenDNS as an anti-porn filter, the best  
<http://nodogeek.com/2009/08/14/opendns-como-filtro-antiporno-el-mejor/>  
