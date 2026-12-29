---
description: "Tutorial to install the original Canon printer and scanner drivers (MP250 example) on Debian and derivatives using an Ubuntu PPA."
tags:
  - canon
  - printers
  - scanner
  - debian
  - ubuntu ppa
alternate: ES/Canon/20191201-drivers-canon-impresora-escaner/instalar-desde-ppa-ubuntu
---
# How to install original CANON printer and scanner drivers on Debian-based operating systems and on Debian, from an Ubuntu PPA (Canon MP250 example)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-drivers-originales-impresoras-canon-en-debian-9-basados.html

---

In modern Linux operating systems, most printers are recognized if you connect them with the cable and click the **+** in the printer settings:  

![](images/image_001.webp)  

entering the password and following the steps is no big deal, and if it works, in my case it installs the one that says ". . . CUPS+Guteprint v5.2. . . . "  

![](images/image_002.webp)  

I think your Linux operating system will recognize most printers; the only drawback is that everything is in English and it is quite hard to understand what it says. If I click on "Printer Options"  

![](images/image_003.webp)  

most things are in English, practically almost everything.  

The solution is to install the original drivers for the Canon MP250 printer  

Here is an image of how it looks once installed:  

![](images/image_004.webp)  

and they are only available for Ubuntu as a PPA, and we are going to install them on Debian.  

I am making this tutorial on [antiX 17.4 ](https://sourceforge.net/projects/antix-linux/files/Final/antiX-17.4/) 32-bit, which is based on Debian 9 Stretch, so it could work on other operating systems based on it, such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management  

**REQUIREMENTS:**  
Have Gedit, synaptic and Gimp installed (because the scanner is used here):  

    sudo apt install gedit synaptic gimp

The original Canon printer drivers are in a post by Ji m at [ubuntuhandbook.org](http://ubuntuhandbook.org/index.php/2018/10/canon-ij-printer-scangear-mp-drivers-ubuntu-18-04-18-10/) because there is an Ubuntu PPA that contains them. There is the PPA of [Thierry Ordissimo](https://launchpad.net/~thierry-f) who has made a fork (branch) of the PPA of [Michael Gruz](https://launchpad.net/~michael-gruz/+archive/ubuntu/canon-trunk):  

Official drivers for Canon printers and multifunction devices, including versions 2.20 and newer (2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8)  

Scangearmp2 driver added on 10/2019  
=============================  
G6000 series, G6080 series, TS5300 series, TS5380 series, TS6300 series, TS6380 series,  
TS7330 series, TS8300 series, TS8380 series, TS8330 series, XK60 series, TS6330 series,  
TS3300 series, E3300 series  

Cnijfilter2 driver added on 10/2019  
===========================  
E3300, G5000, G5080, G6000, G6080, GM2000, GM2080, TR703, TS3300, TS5300,  
TS5380, TS6300, TS6330, TS6380, TS700, TS708, TS7330, TR8300, TS8330,  
TS8380, XK60  

UFRII driver added on 10/2019  
=======================  
MF540 Series, MF642C/643C/644C, iR-ADV C7565 III, LBP622C/623C, MF645C,  
iR-ADV C5550/5560 III, iR2625/2630, LBP227, iPR C165, LBP323/324/325,  
WG7000 Series, iR2635/2645, MF745C/746C, iR-ADV 4545/4551, LBP8750,  
LBP3980M, LBP253, D1300 Series, MF8300 Series, LBP7600C, iPR C1PLUS,  
iR2422, iR1018/1022/1023, iR-ADV 8505, MF8500C Series, LBP251,  
MF6100 Series, iR-ADV C3320, LBP8900, LBP310/311/312, MF520 Series,  
iR-ADV C2020/2030, MF4700 Series, iR-ADV 6255/6265, MF4500w Series,  
iR C5185, MF420 Series, MF720C Series, MF633C/635C, D530/D560,  
L90/L160/L230, iPR C850, MF240 Series, MF7200 Series, MF4500 Series,  
MF4500 Series, MF632C/634C, iR1020/1024/1025, LBP6670, MF240 Series,  
iPR C1, LC600 Series, iR5570/iR6570, MF3010, iR5570/iR6570, MF417,  
MF720C Series, iR-ADV C5045/5051, iR2420, iR7086-7105, MF4320-4350,  
MF631C, iR-ADV 6275, LBP841C, iR-ADV C2025, MF4800 Series, LBP443,  
iR C2880/C3380, MF8300 Series, iR-ADV 8585/8595, iR-ADV C5235/5240,  
LBP712C, LBP441e, LBP653C/654C, MF631C, MF8300C Series, MF510 Series,  
MF4400w Series, LBP252 CARPS2, iR2422, MF633C/635C, LBP842C, D400-450,  
iR-ADV C7280, iR-ADV 4225/4235, L90/L160/L230, MF8400, LBP8780,  
iR3570/iR4570, MF4360-4390, iR C5180, iR-ADV 4045/4051, iR2002/2202,  
MF410 Series, iR-ADV C9270/9280, MF4010 Series, iR C5880/C6880,  
LBP9510C, LBP3950, MF220 Series, iR-ADV C2220/2230, MF6500 Series,  
LBP8730, iR C1325/1335, iR C5870, iR C5180, MF4700 Series, MF9200 Series,  
MF8000 Series, LBP7750C/5460, iR-ADV C250/350, iR8070, iR3030, MF632C/634C,  
iR3235/iR3245, iR3235/iR3245, iR-ADV 6055/6065, iR-ADV 400/500, MF6800 Series,  
iPR C1, LBP8720/8710, iR1018/1022/1023, iR-ADV C3520, iPR C750,  
MF4700 Series, iPR C750, MF4010 Series, iR C1021/C1022, iR1730/1740/1750,  
iR1020/1024/1025, MF735C, iR C2110, D500 Series, LBP8630/8620/8610,  
iR C5870, iR-ADV C256/356, iR2020, iR-ADV 8205, MF8300C Series, MF220 Series,  
iR-ADV 4045, iR105PLUS, MF4800 Series, iR 3180C EUR, MF3010, MF240 Series,  
MF6100 Series, iR-ADV 6055/6065, D460-490, iR2002/2202, iR-ADV 6275,  
MF4360-4390, MF6500 Series, LBP253, MF620C Series, iR-ADV C3320,  
iR-ADV 8085/8095, L410 Series, LBP710C, MF8200C Series, MF110/910 Series,  
L1000, MF732C/734C/735C, iR-ADV C9060/9070, iR2230, MF4500 Series, D530/D560,  
iR-ADV C255/355, LBP312, iR-ADV 4025/4035, iR-ADV 8585/8595, iR2525/2530,  
iR-ADV C2225, iR85PLUS, imageRUNNER1133 series, MF210 Series, LBP3370,  
MF5900 Series, iR-ADV 4245, LBP6710, iR2020, MF8400, MF731C/733C, MF4800 Series,  
MF210 Series, iR-ADV 4245/4251, MF8200C Series, iR-ADV 4545/4551, LBP5360,  
iR C1325/1335, MF110/910 Series, MF7200 Series, iR-ADV C3325/3330, iPR C600,  
MF731C/733C, iR C2550, LBP213, iR-ADV C7260/7270, MF6700 Series, iPR C700/800,  
MF260 Series, iR-ADV C7055/7065, MF9200 Series, iR-ADV C2218, iR-ADV 6555/6565,  
iR-ADV C5535/5540, MF230 Series, MF4400 Series, LBP5900, LBP841C,  
MF5800 Series, iR-ADV C5030/5035, MF732C/734C/735C, iR2525/2530,  
L90/L160/L230, iR-ADV 4025/4035, LBP9650C, iR-ADV 6075, LBP612C/613C,  
iR-ADV 8205, iR-ADV C9270/9280, iPR C1PLUS, LBP6650, LBP6680/3480,  
iR-ADV 4525/4535, MF8500C Series, iPR C850, iR2520, iR-ADV C351, iR2420,  
iPR C850, iR-ADV C3320L, iR-ADV C2020/2030, iR-ADV C7580/7570, iR-ADV C5535/5540,  
iR C1225, iR-ADV 8085/8095, L100/L150/L170, MF4100 Series, iR-ADV C9065,  
iR C3180, LBP5400, iR C5880/C6880, iR-ADV C9075, iR-ADV 4545, MF4200 Series,  
MF9100/9300, iR-ADV C2020L/2030L, MF4500w Series, iR2004/2204, iR C1028/C1030,  
iR8570N, LBP5970/5975, iR2520, LBP9950C/9900C, MF8300C Series, L190/L410 Series,  
LBP215, MF810/820, iR-ADV C255/355, LBP310/311/312, iR3025, LBP9520C, LBP6600,  
iR-ADV C5250/5255, LC800/L3000, LBP843C, D1500 Series, LBP9660C, MF4200 Series,  
iR-ADV C7580/7570, LBP7780C/5480, iR-ADV C3320/3330, MF4100 Series, iR3035/iR3045,  
MF8500C Series, MF8000 Series, MF4320-4350, iR2022/2025/2030, LBP351/352,  
MF4600 Series, LBP653C/654C, iR-ADV C2020i/2030i, LBP651C, iR2016, MF7400 Series,  
MF5900 Series, iR-ADV C7580/7570, MF210 Series, MF8000C Series, D1100,  
iR-ADV C355, LBP9600C/9500C, MF4400 Series, iR-ADV C5235/5240, LBP3800,  
MF4400 Series, LBP712C, LBP611C, MF720C Series, iR2022/2025/2030, LBP4500,  
LBP843C, LBP6700, iPR C650, LBP214, LBP161/162, MF8000C Series, LBP3920/3970,  
iR9070, MF5800 Series, MF260 Series, LBP7660C, iPR C750, LBP6780/3580, iR3230,  
iR C6870, iR2318/2320, LBP652C/654C, iR C1028/C1030, MF731C/733C, iR5075,  
iR-ADV C5045/5051, iR-ADV C2220/2230, iR2016, MF220 Series, D570, iR-ADV C256/356,  
iR-ADV C3525/3530, MF8400, iR C1021/C1022, iR2270/iR2870, LBP215, D400-450,  
MF520 Series, iR-ADV C356, LBP611C, LBP351/352, iR-ADV 6255/6265, iPR C700/800,  
iR C2580, iR-ADV 8505, D500 Series, LBP441, LBP3910/3930, iR-ADV 8505,  
iR C3000 Series, iR-ADV C9065/9075, iR-ADV 8285/8295, iR-ADV 6575,  
iR2535/2545, LBP612C/613C, iR2270/iR2870, LBP161/162, MF4600 Series,  
MF632C/634C, iR C4080/C4580, MF4360-4390, MF620C Series, MF620C Series,  
iR-ADV 4525/4535, LBP351/352, iR-ADV C5550/5560, iR-ADV 6575, iR-ADV C3325/3330,  
LBP214, iR3225, MF8200C Series, iR3530, iR-ADV 6555/6565, iR-ADV C7260/7270,  
LBP5910M, LBP3360, MF9100/9300, LBP3980, iR-ADV 8285/8295, iR3025, iR C5185,  
iR5075, LBP211/212, iR C2380/2550, L100/L150/L170, LBP251, iR-ADV 8105,  
MF8300 Series, iR-ADV 6555/6565, iR7086-7105, LBP7700C, iR1435, MF4600 Series,  
MF6500 Series, D1300 Series, iR-ADV 6560, MF230 Series, iR 5880C/6880C EUR,  
iR C4080, LBP3410, iR C3880/C4580, MF4100 Series, D1100, LBP3700,  
iR C3000 Series, iR5055/iR5065, iR2830, iR3035/iR3045, iR1435, MF8000C Series,  
MF420 Series, LBP251 CARPS2, iR2535/2545, iR105i, LBP253, iPR C650, MF9200 Series,  
D460-490, MF520 Series, iR-ADV C5030/5035, iR-ADV C3520/3530, iR-ADV 8585/8595,  
iR-ADV 4525/4535, iR-ADV C5250/5255, LBP712C, iR-ADV C5535/5540, iR2018,  
iR3570/iR4570, iR C3080/3480/3580, iPR C700/800, LBP6750/3560, MF7100 Series,  
iR2230, MF410 Series, iR C3080/C3580, MF8000 Series, iR-ADV C7565, MF4320-4350,  
iR-ADV C7565, LBP6670, LBP6650/3470, MF4200 Series, iR C6870, D400-450,  
iR C2880/C3380, MF810/820, iR5055/iR5065, iR-ADV C7565, L190/L410 Series,  
LBP3460, LBP612C, iR-ADV 8105, iR C3000 Series, iR2318/2320, LBP7660C, LBP252,  
iR7270N, LBP252, LC800/L3000, LBP5960, iR2006/2206, MF510 Series, L250, LBP442,  
iR1730/1740/1750, LBP5910, iR2018, iR-ADV C7055/7065, iR-ADV C5550/5560,  
iR-ADV 6575, MF510 Series, iR-ADV 4225/4235, D570, MF7400 Series, LBP7680C/5280,  
MF230 Series, iR3225, iR4530, iR-ADV C3525/3530, iR-ADV 6075, iR-ADV C350,  
iR-ADV C5550/5560, iR-ADV C475 III, LBP225, MF741C/743C, iR-ADV 4545/4551 III,  
LBP223, iR-ADV 715 III, iR-ADV C3520 III, LBP226, iR-ADV 4525/4535 III, LBP664C,  
iR-ADV 8505 III, iR-ADV C256/356 III, MF440 Series, iR-ADV 8585/8595 III, iR-ADV 615,  
iR-ADV 6575 III, LBP228, iR-ADV C7580/7570 III, iR1643i, iR1643P, LBP621C,  
iR-ADV 525 III, iPR C710/810/910, LBP852C, iR-ADV C3525/3530 III, iR-ADV 525,  
LBP222, MF641C, D1600 Series, WG7000Z Series, iR-ADV 6555/6565 III, iR-ADV 715,  
LBP663C, iR-ADV C5535/5540 III, MF742C/744C, iR-ADV 615 III  

**Creating the repository file**  
Put the following in the terminal:  

    sudo gedit /etc/apt/sources.list.d/thierry-f-fork-michael-gruz.list

**Note:** It can be another name, for example:  

sudo gedit /etc/apt/sources.list.d/canon-drivers.list  

**Let's continue.-** Since I have put the command in the terminal, it will appear like this:  

![](images/image_005.webp)  

leave it open there and let's continue with the following.  

Go to the following page:  

**Canon IJ Printer, ScanGear MP Drivers for Ubuntu 18.04, 18.10 | UbuntuHandbook**  
<http://ubuntuhandbook.org/index.php/2018/10/canon-ij-printer-scangear-mp-drivers-ubuntu-18-04-18-10/>  

notice where the PPA is and copy the address from ppa:  

![](images/image_006.webp)  

paste it into Google:  

![](images/image_007.webp)  

the first thing that appeared in the search, that is, the address is this:  

<https://launchpad.net/~thierry-f/+archive/ubuntu/fork-michael-gruz>  

you must go there and further down there is the following, you have to click on it:  

![](images/image_008.webp)  

and the other options will open; there you must copy the **Signing key**:  

![](images/image_009.webp)  

in my case the **Signing key** is this:  

E85CCE014112132659E6F35D3BA6E6CCE411CFCF  

I must add this number at the end of the following command:  

sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys **your-Signing-key**  

in my case it should look like this, and put it in a terminal and run it:  

    sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys E85CCE014112132659E6F35D3BA6E6CCE411CFCF

this may take a while; at the end it looks like this:  

![](images/image_010.webp)  

now let's go on to the next step, I must click on the following arrow that I show you to choose a version:  

![](images/image_011.webp)  

This step is somewhat complicated; let me explain that you must take into account the year the Ubuntu version was published (or released) and the year of the Debian version so that the packages are compatible  

for Ubuntu 18.04 Bionic:  

<https://wiki.ubuntu.com/Releases>  

![](images/image_012.webp)  

and Debian 9 Stretch  

<https://wiki.debian.org/DebianReleases>  

![](images/image_013.webp)  

you will see that the dates are not that far apart from each other:  

**For Debian 9 Stretch **  

**Ubuntu 18.04 LTS Bionic April 26, 2018**  

**Debian 9 Stretch 2017-06-17**  

**For Debian 10 Buster**  
We can also choose Ubuntu 18.04 because the date is not that far apart:  

**Ubuntu 18.04 LTS Bionic April 26, 2018**  

**Debian 10 Buster 2019-07-06**  

This is very important because it gives us a chance that it will work. Of course, the closer the date is, the better (it is because of the package versions).  

**Possible dependency conflicts.-** In the case of the Canon drivers there were no problems, but that could happen and it might not be possible to install an Ubuntu PPA on Debian; thank God in this case it did not happen. But for example the [Shutter PPA](https://www.linuxuprising.com/2018/10/shutter-removed-from-ubuntu-1810-and.html) for Ubuntu 19.10 cannot be installed on Debian 10 Buster according to what I have [read](https://www.blogger.com/No%20es%20posible%20instalar%20Shutter%20en%20Debian%2010%20Buster%20de%20ninguna%20manera%20(se%20necesitan%20desarrolladores%20para%20actualizar%20librer%C3%ADas%20perl)%20~%20Proyecto%20Facilitar%20el%20Software%20Libre%20en%20el%20Ecuador%20https://facilitarelsoftwarelibre.blogspot.com/2019/12/no-es-posible-instalar-shutter-en.html), and there is no way to install it until the developers update some perl libraries.  

**Concept of the Ubuntu and Debian package timeline**.- There choose the Bionic version because, as we saw, the year of publication is similar:  

![](images/image_014.webp)  

and then you must select all that code and copy it:  

![](images/image_015.webp)  

and you must paste it into the Gedit window that we left open, like this:  

![](images/image_016.webp)  

it will paste like this:  

![](images/image_017.webp)  

**For 64 or 32 bits**  

**For 64 bits** I must add the following:  

[arch=amd64]  

on the first line after the word "deb", it should look like this:  

    deb [arch=amd64] http://ppa.launchpad.net/thierry-f/fork-michael-gruz/ubuntu bionic main
    deb-src http://ppa.launchpad.net/thierry-f/fork-michael-gruz/ubuntu bionic main

here I leave you an image:  

![](images/image_018.webp)  
and you must save it.**  

**For 32 bits** I must add the following:  

[arch=i386]  

on the first line after the word "deb", it should look like this:  

![](images/image_019.webp)  

and save it.  

**Will 32 bits always be available in a PPA?**  
In the case of this PPA, the developer did also compile the 32-bit packages for Ubuntu 18.04, but it is possible that in more modern versions of Ubuntu he does not do so  

To check whether the PPA has 32-bit packages or not, click here on the PPA web page on launchpad:  

<https://launchpad.net/~thierry-f/+archive/ubuntu/fork-michael-gruz>   

![](images/image_020.webp)  

there search like this:  

![](images/image_021.webp)  

The image above is very large; if you cannot see it well, right-click it and open it in another tab. In this case the 64-bit and 32-bit packages are available  

But there are some packages that say ". . all.deb"; those can be installed on 32 and 64 bit (generally):  

![](images/image_022.webp)  

now you must update the repositories:  

    sudo apt update

Use Synaptic's search tool (the magnifying glass) and there type, for example, in my case the name of my printer: "MP250" (for you, that of your printer's model):  

![](images/image_023.webp)  

and it appears like this, mark it to install:  

![](images/image_024.webp)  

and also mark the scanner driver to install; there is the driver for my scanner of the Canon MP250 printer:  

![](images/image_025.webp)  

and now install it  

**Another way to search.-** is the following way: in Synaptic click on "**Origin** " (see the numbers I have put in the image), there search for the PPA and search for the Driver and mark it to install (this is important because this way you can realize that there are many more drivers and other packages)  

![](images/image_026.webp)  

In my case, for the **Canon MP250** printer, the following are all the packages that I must search for and install:  

**cnijfilter2  
scangearmp2  
cndrvcups-utility  
cndrvcups-common  
libpng12-0  

after installing, **restart the computer**  

**Adding the printer.-** Now after it has restarted, we are going to add the Canon printer from the original drivers  

**Requirements:**  
- The printer must be connected to the computer (USB cable)  
- The printer must be turned on  
in your Linux operating system go to the place where the printer settings are and click the **+**, enter your password and Accept, wait a bit for it to load:  

![](images/image_027.webp)  

in my case the name of the device I need is:  

"Canon MP250 series CNUSB #1"  

and in my case the name of the package is:  

cnijfilter-mp250series  

in the following image I mark them with red arrows so that you can see the important letters in synaptic:  

![](images/image_028.webp)  

and that is why I know that it is that one, and then:  

![](images/image_029.webp)  

**Tip:** In case it does not appear, close all the printer windows and start over again, or restart again and try once more (it must appear)  

and this appears:  

![](images/image_030.webp)  

and I change its name because there is already a printer with that name, and, so as never to make a mistake, I set it like this:  

![](images/image_031.webp)  

and it asks me whether I want to print a test page; I say yes:  

![](images/image_032.webp)  

and that is all, it works. See the following image of how it now looks in Spanish:  

![](images/image_033.webp)  

now it can indeed be used properly to print from Linux  

**WPS Office Linux.-** The following image shows how the driver that comes with Linux operating systems CUPS+Guterpint looks:  

![](images/image_034.webp)  

now the original Canon driver:  

![](images/image_035.webp)  

the difference is too much, right?  

**LibreOffice**.- In the following image I will show the CUPS+Guteprint printer:  

![](images/image_036.webp)  

and now the printer from the original Canon drivers:  

![](images/image_037.webp)  

the options are now in Spanish  

**Evince Document Viewer.-** To view PDF, ePUB, comic books and other formats. This one now also has the options in Spanish in the print options  

To install:  

    sudo apt install evince

Here is an image with the system printer:  

![](images/image_038.webp)  

it is in English:  

![](images/image_039.webp)  

and here the Canon printer from the original drivers that we installed:  

![](images/image_040.webp)  

it is in Spanish:  

![](images/image_041.webp)  

**Atril document viewer**.- This one is also like evince for viewing PDF, ePUB, comic books and other formats  

To install:  

    sudo apt install atril

I am not including screenshots because it is like the other one.  

**Note:** Unfortunately the Spanish language is not available in all applications  

**Setting the printer with the original drivers as Default.-** In my Linux operating system I go to the option where the printer is and I right-click and click on:  

![](images/image_042.webp)  

it asks me:  

![](images/image_043.webp)  

it asks me to enter the password, I enter it and that's it  

**Set A4 or another paper type by default.-** I live in Ecuador; here we use A4 paper to print almost everywhere, so I prefer to configure my printer for A4. In my Linux operating system I go to the option where the printer is and I right-click and properties:  

![](images/image_044.webp)  

and there search for Page setup:  

![](images/image_045.webp)  

set it to A4  

![](images/image_046.webp)  

apply and accept:  

![](images/image_047.webp)  

**For the scanner, the ScanGear MP tool.-** We had installed Gimp, click on:  

![](images/image_048.webp)  

and there are the options:  

![](images/image_049.webp)  

I wait for it to warm up and scan:  

![](images/image_050.webp)  

and I scan a double guaba leaf:  

![](images/image_051.webp)  

**cndrvcups-utility and cndrvcups-common.-** About these packages: they are only for registering a few printers; read the following:  

"Utility registers printers that will be used from the following installed printer drivers.\n\n- Canon UFR II/UFRII LT Printer Driver for Linux\n- Canon UFRII LT Printer Driver for Linux"  

that application creates an entry in:  

![](images/image_052.webp)  

in the following image I point to the application (seen in synaptic) and the file that creates the icon entry so that it shows among all the applications:  

![](images/image_053.webp)  

to see its content, put the following in the terminal:  

    gedit /usr/share/applications/cnsetuputil.desktop

and it will appear like this:  

![](images/image_054.webp)  

there I point to where the comment and the executable are. If you want, put the following in the terminal:  

    /usr/bin/cnsetuputil

Well, it is only for that kind of UFR II and UFRII LT printers, nothing more; for any other one it is no use (IT DOES NOT WORK TO INSTALL MY CANON MP250).  

For the utility that registers that kind of printer to work, you have to install the following package from the PPA:  

    sudo apt install cndrvcups-ufr2-us

`  
`

`just by installing that package:`

`  
`

`[![](images/image_055.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiPySOJejMVMTkTg_8kYqsIo8jmt1hBR7sO_4QOtxTK7gyDBOhXI7cW_vcv5AQhGGrL80xpwmOxWAdJFdE0Osv4U0wlTd6j8-pxjmajqE68ycWE2GEfoM8wLjSY3Pl1Y2sTAYQcujy3biI/s1600/Selecci%25C3%25B3n_065.png)`

`  
`

the application works when you open it:

![](images/image_056.webp)

and there select that type of printer (I do not have one)

![](images/image_057.webp)

**Note:** These packages "cndrvcups-utility and cndrvcups-common" in the [PPA](https://launchpad.net/~thierry-f/+archive/ubuntu/fork-michael-gruz) are not available for Disco 19.04 as of this date, December 11, 2019, and I do not know if they will add them later.

God bless you  

**Based on:**  

**How to add PPA repositories on Debian**  
<https://blog.desdelinux.net/como-agregar-repositorios-ppa-en-debian/>  

**QUERIES ABOUT THE CANON DRIVERS:**  

CANON PIXMA MG3100 is not running> Print, Scan, Fax> Use Ubuntu> Forum> ubuntuusers.de  
<https://forum.ubuntuusers.de/topic/canon-pixma-mg3100-laeuft-nicht/>  
**Note:** Here they explain that libpng12-0 is necessary  

**Drivers for Canon IJ printers (ScanGear) for Gnu Linux | LiGNUx.com**  
<https://lignux.com/controladores-para-impresoras-canon-ij-scangear-para-gnu-linux/>  

**Installing Canon Pixma iP1600 in Linux Mint 19 - Linux Mint Forums**  
<https://forums.linuxmint.com/viewtopic.php?t=289888>  

**Support for Canon printers and multifunctionals on Ubuntu and derivatives**  
<https://www.edivaldobrito.com.br/suporte-a-impressoras-e-multifuncionais-da-canon/>  
