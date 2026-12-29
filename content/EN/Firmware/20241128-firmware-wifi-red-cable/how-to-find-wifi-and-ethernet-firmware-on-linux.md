---
description: "How to find the WiFi and Ethernet firmware or driver on Linux with lspci, add contrib and non-free, and locate the driver in Synaptic."
tags:
  - firmware
  - wifi
  - ethernet
  - debian
  - drivers
alternate: ES/Firmware/20241128-firmware-wifi-red-cable/saber-controlador
---
# How to find out what the Firmware (driver) is on Linux for WiFi and wired network on my computer

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-saber-cual-es-el-firmware-de-los-controladores-de-internet-de-mi-ordenador.html

---

Firmware is a type of software that is installed in electronic devices such as computers, routers, printers and digital cameras. In essence, firmware acts as an intermediary between the device's operating system and the hardware. It tells the hardware how it should work and handles the communication between the two.

**Some of the specific functions of firmware include:**

  * **Initialize the hardware:** When a device is turned on, the firmware is the first software that runs. It is responsible for initializing all the hardware components, such as memory, the processor and the input/output devices.
  * **Control the hardware:** Firmware controls the operation of the hardware at a very basic level. For example, it can control the processor clock speed, the power supply voltage of the components and the configuration of the input/output devices.
  * **Provide an interface to the operating system:** Firmware provides an interface to the operating system that allows it to control the hardware. The operating system uses this interface to send commands to the hardware and read its status.
  * **Store the configuration:** Firmware can be used to store the device configuration, such as the date and time, the network configuration and the user preferences.

Firmware is an essential part of any electronic device. Without it, the device could not work correctly. 

Here are some examples of firmware:

  * **The BIOS:** The BIOS is a type of firmware found in computers. It is responsible for initializing the computer's hardware and loading the operating system.
  * **Router firmware:** Router firmware is responsible for controlling the operation of the router. It configures the Internet connection, manages network security and allows devices to connect to the network.
  * **Printer firmware:** Printer firmware is responsible for controlling the operation of the printer. It interprets the data sent from the computer and converts it into instructions for the printer.
  * **Digital camera firmware:** Digital camera firmware is responsible for controlling the operation of the camera. It controls exposure, focus and other camera settings.
  * **Ethernet adapter firmware:** The wired connection of a desktop computer or laptop is generally called "Ethernet". This connection uses a cable known as an Ethernet cable (usually a Cat5, Cat5e, Cat6, etc. cable) that connects through an Ethernet port on a computer to a router or modem to provide Internet access or access to a local network (LAN). When the computer is turned on, the firmware configures its components and prepares it for data transfer. 

When installing any Linux Operating System, the necessary firmware will be installed automatically without user intervention, but:

I have downloaded Debian Netinstall CD and it is at Debian 12 version and I have installed it on a pendrive so that it is a Portable Linux, and it works well on the computer where I created it, but I wanted to test it on another computer and it does not work. By the way, maybe you do not know it, but you can install a Linux, for example MX Linux, on a pendrive to have a Portable Linux, and I have tested it on 3 computers here at home and it works well on all of them, that is, quite a few Drivers from different machines remain installed, because it works on the three different computers; but when installing Debian Netinstall CD and not installing any desktop environment but leaving it only as if it were a server with only the terminal (without any graphical interface), then if you put the pendrive of that installation in another computer, the internet does not work on another computer other than the one where it was installed. This is because in this type of minimalist installation of Debian Netinstall CD, only the drivers that the computer needs are downloaded and nothing more, so for me this tutorial is important, to know which driver to install so that my Portable Linux works on another computer (I clarify once again that if you create a Portable Linux, for example with MX Linux, it works on my other computers; only Debian Netinstall CD is the one that does not work)

If you want to know how to download debian, here I leave you some entries (there is Debian NetInstall CD):  

<https://facilitarelsoftwarelibre.blogspot.com/2023/09/donde-descargar-debian-11-bullseye.html.html>  

<https://facilitarelsoftwarelibre.blogspot.com/2019/12/donde-descargar-debian-10-buster.html>

<https://facilitarelsoftwarelibre.blogspot.com/2019/12/donde-descargar-debian-9-stretch.html>  

## Command to find out the Wi-Fi and Ethernet driver

If the Wi-Fi or wired internet does not work, to see which driver has to be installed, put in the terminal:  

    lspci -nn | egrep -i 'network|ethernet|wireless|wi-fi'

Explanation.- To understand how it works:

  1. **`lspci -nn`**: This command shows a list of all the PCI (Peripheral Component Interconnect) devices in your system. The `-nn` parameter makes the command show both the device name and its vendor and device ID in hexadecimal format. For example:

         02:00.0 Network controller [0280]: Intel Corporation Wireless 8260 [8086:24f3] (rev 3a)

  2. **`|`**: This is a pipe operator that takes the output of the previous command (`lspci -nn`) and passes it as input to the next command (`egrep`).
  3. **`egrep -i 'network|ethernet|wireless|wi-fi'`**: `egrep` is an improved version of `grep` that allows the use of extended regular expressions. The `-i` option makes the search case-insensitive. The regular expression `'network|ethernet|wireless|wi-fi'` looks for lines that contain any of the words "network", "ethernet", "wireless" or "wi-fi".

     * `'network|ethernet|wireless|wi-fi'`: This regular expression uses the `|` character to separate the different search terms. In this case, it is looking for any of the words "network", "ethernet", "wireless" or "wi-fi" in the output of `lspci -nn`.

Then, the complete command `lspci -nn | egrep -i 'network|ethernet|wireless|wi-fi'` does the following:

  1. Lists all the PCI devices on the system together with their vendor and device IDs.
  2. Filters that list to show only network-related devices, whether network controllers, Ethernet cards, wireless cards or Wi-Fi devices.

this command will identify the network devices on your system. 

it shows me the following result:

![](images/image_001.webp)

For Wi-Fi the driver I must look for is Broadcom BCM4312; this driver is proprietary and that is why it does not appear (in Debian)

## Viewing the repositories in nano

before continuing I would like you to see the repositories that are installed in Debian; put in a terminal:

    sudo nano /etc/apt/sources.list 

it appears to me:

![](images/image_002.webp)

If you observe, there is only the repository:

main 

there are no repositories: 

contrib

non-free

**Note 1:** I use nano because here in KDE it does not let me use Kate as superuser (that is, launching it with sudo kate). 

**Note 2:** Also at the end there is an MX Linux repository; it appears there because I added it (pay attention in this case to what will happen)

## The solution is to add the contrib and non-free repositories  

About these repositories I made an entry:

**What is the difference between Debian contrib and non-free and how it corresponds with Ubuntu**  
<https://facilitarelsoftwarelibre.blogspot.com/2016/05/cual-es-la-diferencia-entre-debian.html>  

To add the repositories:

contrib

non-free

to /etc/apt/sources.list, to do this I must put in a terminal:  

    sudo apt-add-repository contrib 

![](images/image_003.webp)

and then to add the other repository:  

    sudo apt-add-repository non-free

well now I must reload the repositories:

    sudo apt update

if you want to see the repositories we have added, put again:

    sudo nano /etc/apt/sources.list 

it appears to me now:

![](images/image_004.webp)

well, now the best for me is to use synaptic; if you did not have it installed you must install it:

    sudo apt install synaptic

and open synaptic and search for the driver name, in my case it is:

broadcom 

![](images/image_005.webp)

it appears like this:

![](images/image_006.webp)

of these new drivers, in the description list there is one that has the one that is for my laptop:

![](images/image_007.webp)

it is the driver for broadcom BCM4312

Ah, by the way, before it appeared like this in synaptic:

![](images/image_008.webp)

that was because the contrib and non-free repositories were not there, which now are, now I can install the package that corresponds to me.  

and then if the wifi does not appear you must restart and it will appear in the network management  

## How to disable the contrib and non-free repositories

If for some reason you no longer need them put:  

    sudo apt-add-repository --remove contrib

and then to remove the other one:  

    sudo apt-add-repository --remove non-free 

and if you want you can check them in sources.list with nano:

    sudo nano /etc/apt/sources.list 

**Note:** In Debian 12 the non-free and contrib repositories are already included, but in my case they have removed the driver from the repositories and I cannot find it; I think the solution will be to use the deb package from debian 11, which is the closest, but for the moment I am not going to do it, I stay with debian 11

**QUERIES**

**Can't see Wi-Fi networks on a fresh KDE neon install**

<https://www.reddit.com/r/kdeneon/comments/11j29xa/cant_see_wifi_networks_on_a_fresh_kde_neon_install/>  

**How to Enable the Contrib and Non-Free Repositories on Debian 12**  
<https://linuxhint.com/enable-contrib-non-free-repositories-debian-12/>
