---
description: "What Debian's contrib and non-free sections are and which Ubuntu repositories (restricted and multiverse) they correspond to."
tags:
  - debian
  - ubuntu
  - repositories
  - free software
  - packages
alternate: ES/deb/20160728-diferencia-debian-contrib-y-non-free/ubuntu
---
# What is the difference between Debian contrib and non-free and how does it correspond to Ubuntu

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2016/05/cual-es-la-diferencia-entre-debian.html

---

**SUMMARY**  
I am a user of [UbuntuStudio](http://ubuntustudio.org/) and I know there is another very good distribution called [Deepin Linux](https://www.deepin.org/?language=en), and from it you could install programs for Ubuntu 14.04, and then 16.04 came out and I no longer knew where the packages were; besides, something happened: Deepin no longer uses Ubuntu's packages for its new versions but Debian's, so I had to investigate to find out what the difference is and where they are.  
Some Deepin Linux packages, a very few of them (those that do not have so many dependencies), can be installed on Ubuntu 16.04; they are here:  

<http://packages.deepin.com/deepin/pool/>  

![](images/image_001.webp)  

Of their packages, these are useful:  

**FFmulticonverter 1.7.2**  
<http://packages.deepin.com/deepin/pool/main/f/ffmulticonverter-dmo/>  

**VMware**  
<http://packages.deepin.com/deepin/pool/non-free/v/vmware-workstation-install/>  
(but I think nobody is going to use that, it is paid, who knows how much it costs; for that I use Virtualbox. But anyway I think this post will be useful as educational. Besides, it is only available in 64 bits)  

**The following is a translation using [Google Translate](https://translate.google.com/) and corrected by me:**  

"In short, it is about what the  

**Ubuntu file divisions** mean:  

1) **main**: Free software, officially supported by Canonical  

2) **universe**: Free software, not supported by Canonical  

3) **restricted**: Non-free software officially supported by Canonical (mainly includes device drivers, among others)  

4) multiverse: Non-free software not supported by Canonical (non-free flashplugin comes from here)  

**Debian has these divisions:**  

1) **main**: All free software that follows the DFSG ([Debian Free Software Guidelines](https://www.debian.org/social_contract.es.html))  

2) **contrib**: Free software that follows the DFSG but depends on non-free software.  

3) **non-free**: All types of non-free software that do not follow the DFSG.  

Since Debian does not differentiate between packages in the support base (as all programs are backed by the Debian community), **contrib and non-free** packages correspond to **restricted** / **multiverse** in Ubuntu. By default, all contrib and non-free packages go into Multiverse when they are synchronized. If Canonical intends to support them, they move to restricted."  

That is the end of the translation. Here I will place a screenshot of synaptic where you can see that on my laptop some non-free drivers are being used:  

![](images/image_002.webp)  

On my Dell Inspiron 1750 laptop, without bcmwl-kernel-source I would have no Wi-Fi  

**Source:**  
What is the difference between Debian contrib & non-free and how it corresponds to Ubuntu? - Ask Ubuntu  
<http://askubuntu.com/questions/27513/what-is-the-difference-between-debian-contrib-non-free-and-how-it-corresponds>
