---
description: "Tutorial to install the Broadcom BCM4312 Wi-Fi driver on Debian 11 and 12 KDE using the contrib and non-free repositories, with synaptic and nano."
tags:
  - wi-fi
  - debian
  - broadcom bcm4312
  - drivers
  - synaptic
alternate: ES/Wifi/20230528-controlador-wifi-debian/dell-inspiron-1750
---
# How to Install the Wi-Fi Driver on Debian 11, 12 KDE (example for my Dell Inspiron 1750 Laptop)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-instalar-controlador-privativo-del-wi-fi-en-debian.html

---

I have [downloaded](https://facilitarelsoftwarelibre.blogspot.com/search/label/Descargar%20Debian) Debian 11, the KDE version, and I have installed it (the non-free version) on my laptop, a Dell Inspiron 1750, but Wi-Fi does not work for me; I only have internet by connecting the cable directly to the laptop:

![](images/image_001.webp)

If you want to know how to download Debian, here are some entries for you:  

<https://facilitarelsoftwarelibre.blogspot.com/2023/09/donde-descargar-debian-11-bullseye.html.html>   

<https://facilitarelsoftwarelibre.blogspot.com/2019/12/donde-descargar-debian-10-buster.html>

<https://facilitarelsoftwarelibre.blogspot.com/2019/12/donde-descargar-debian-9-stretch.html>   

## Video Tutorial

I have made a video of the whole process:

[Watch the video on YouTube](https://www.youtube.com/watch?v=AAh3vWWqbRs)

## Command to find out the Wi-Fi

Wi-Fi does not work because it has a proprietary driver that is not enabled for installation in the Debian version I installed. Well, it is important to know which driver must be installed; type in the terminal:  

    lspci -nn | egrep -i 'network|ethernet|wireless|wi-fi'

**Explanation.-** To understand how it works:

1.) **`lspci -nn`**: This command shows a list of all PCI (Peripheral Component Interconnect) devices on your system. The `-nn` parameter makes the command show both the device name and its vendor and device ID in hexadecimal format. For example:

    02:00.0 Network controller [0280]: Intel Corporation Wireless 8260 [8086:24f3] (rev 3a)

2.) **`|`**: This is a pipe operator that takes the output of the previous command (`lspci -nn`) and passes it as input to the next command (`egrep`).

3.) **`egrep -i 'network|ethernet|wireless|wi-fi'`**: `egrep` is an enhanced version of `grep` that allows the use of extended regular expressions. The `-i` option makes the search case-insensitive. The regular expression `'network|ethernet|wireless|wi-fi'` searches for lines containing any of the words "network", "ethernet", "wireless" or "wi-fi".

- `'network|ethernet|wireless|wi-fi'`: This regular expression uses the `|` character to separate the different search terms. In this case, it is searching for any of the words "network", "ethernet", "wireless" or "wi-fi" in the output of `lspci -nn`.

So, the complete command `lspci -nn | egrep -i 'network|ethernet|wireless|wi-fi'` does the following:

1.) Lists all PCI devices in the system along with their vendor and device IDs.

2.) Filters that list to show only network-related devices, whether network controllers, Ethernet cards, wireless cards or Wi-Fi devices.

this command will identify the network devices on your system. 

it shows me the following result:

![](images/image_002.webp)

this means the driver I must look for is Broadcom BCM4312; this driver is proprietary and that is why it does not appear (in Debian)

## Viewing the repositories in nano

before continuing I would like you to look at the repositories installed in Debian; type in a terminal:

    sudo nano /etc/apt/sources.list 

this is what appears to me:

![](images/image_003.webp)

If you look, there is only the repository:

main 

the repositories are not there: 

contrib

non-free

**Note 1:** I use nano because here in KDE it does not let me use Kate as superuser (that is, launching it with sudo kate). 

**Note 2:** Also there at the end you can see an MX Linux repository; it appears there because I added it (pay attention in this case to what will happen)

## The solution is to add the contrib and non-free repositories  

I wrote an entry about these repositories:

**What is the difference between Debian contrib and non-free and how it corresponds to Ubuntu**  
<https://facilitarelsoftwarelibre.blogspot.com/2016/05/cual-es-la-diferencia-entre-debian.html>   

To add the repositories:

contrib

non-free

to /etc/apt/sources.list, to do this I must type in a terminal:  

    sudo apt-add-repository contrib 

![](images/image_004.webp)

and then to add the other repository:  

    sudo apt-add-repository non-free

well, now I must reload the repositories:

    sudo apt update

if you want to see the repositories we have added, type again:

    sudo nano /etc/apt/sources.list 

this is what appears to me now:

![](images/image_005.webp)

well, now the best thing for me is to use synaptic; if you did not have it installed, you must install it:

    sudo apt install synaptic

and open synaptic and search for the driver name; in my case it is:

broadcom 

![](images/image_006.webp)

it appears like this to me:

![](images/image_007.webp)

of these new drivers, in the description list there is one that has the one for my laptop:

![](images/image_008.webp)

it is the driver for broadcom BCM4312

Ah, by the way, before it appeared like this to me in synaptic:

![](images/image_009.webp)

that was because the contrib and non-free repositories were not there, which now are; now I can install the package that corresponds to me.  

and then if the Wi-Fi does not appear, you must restart and it will appear in the network management  

## How to disable the contrib and non-free repositories

If for some reason you no longer need them, type:  

    sudo apt-add-repository --remove contrib

and then to remove the other one:  

    sudo apt-add-repository --remove non-free 

and if you wish you can check them in sources.list with nano:

    sudo nano /etc/apt/sources.list 

**Note:** In Debian 12 the non-free and contrib repositories are already included, but in my case they have removed the driver from the repositories and I cannot find it; I think the solution will be to use the deb package from Debian 11, which is the closest, but for the moment I am not going to do that; I will stay with Debian 11

**REFERENCES**

**Can't see Wi-Fi networks on a fresh KDE neon install**

<https://www.reddit.com/r/kdeneon/comments/11j29xa/cant_see_wifi_networks_on_a_fresh_kde_neon_install/>   

**How to Enable the Contrib and Non-Free Repositories on Debian 12**  
<https://linuxhint.com/enable-contrib-non-free-repositories-debian-12/>
