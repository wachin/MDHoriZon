---
description: "Notice of the discontinued AV Linux kernel repository due to the CVE-2021-43267 vulnerability in TIPC, with notes for AVL-MXE."
tags:
  - av linux
  - kernel
  - vulnerability
  - tipc
  - cve-2021-43267
alternate: ES/AV-Linux/20220328-kernel-de-av-linux-descontinuado/repositorio-y-vulnerabilidad
---
# The AV Linux Kernel Repository Has Been Discontinued (due to a vulnerability found and maintenance difficulties)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/se-ha-descontinuado-el-repositorio-del-kernel-de-avlinux.html

---

Unfortunately the AV Linux Kernel has been discontinued; I understand it was because a very serious security flaw was found in the Kernel from versions 5.10-rc1 to 5.14.15. We see that in the following post:  

![](images/image_001.webp)

**POC of Linux Kernel TIPC remote code execution (CVE-2021-43267) flaw has been disclosed**  
by do son · November 29, 2021  
<https://securityonline.info/cve-2021-43267-poc/>  

which translated would be:

> A vulnerability was found in net/tipc/crypto.c in the Linux kernel before version 5.14.16. The Transparent Inter-Process Communication (TIPC) feature allows remote attackers to exploit insufficient validation of the user-supplied MSG_CRYPTO message type. This vulnerability is a heap overflow vulnerability. Attackers can use this vulnerability remotely or locally to execute arbitrary code, gain kernel privileges and attack the whole system.  
>   
> **Affected version**  
>  Linux kernel 5.10-rc1 – 5.14.15  
>   
> **Unaffected version**  
>  Linux kernel 5.14.16  
>   
> **Solution**  
>  In this regard, we recommend that users update the Linux Kernel to the latest version in time.  
> 

**Note:** Be careful not to misinterpret this translation; it clearly says that the vulnerability is before version 5.14.16, which is why version 5.14.15 and earlier up to 5.10-rc-1 are affected, but before those there is no such vulnerability mentioned.  

Now, the following is the translation I made of the post on the AV Linux page:  

**AV Linux Kernel Repository is discontinued**  
<http://www.bandshed.net/2022/02/16/av-linux-kernel-repository-is-discontinued/>
February 16, 2022

> Kernel maintenance for a distributed product comes with the inherent obligation to take into account the security of its Users and that has always been done, but it has become too large a responsibility to bear and both Trulan and I feel it should become a task more suited to full-time employees. The Liquorix project has been doing full-time kernel maintenance for many years and is well established in the Linux community as a source of high-performance, well-supported kernels. In recent years, AV Linux has always provided the Liquorix repository as an alternative source of kernels to serve those who have new computers and those who require the installation of proprietary AMD and nVidia video drivers, and with the release of AV Linux MX-21 Edition Liquorix is now the kernel supplied by default. It is important to note that the Liquorix Kernel sources are also packaged by MX Packager 'Stevo' and are included directly in the MX Linux repositories without needing to enable the Liquorix repository itself.  
>   
>  For users of earlier versions of AV Linux MX Edition (AVL-MXE) based on MX-19/Debian Buster, you must disable and/or remove the AVL Kernel Repo by editing your /etc/apt/sources.list file so that when the system update is done it does not make the package manager complain about the missing repositories... "Hey, but how do I do that!?" To do this, start AV Linux Assistant and go to the 'SYS-Editor' tab. The top button option will be "Edit APT source list"  
>   
> 
> 
> ![](images/image_002.webp)
> 
>   
>   
>  This will open the /etc/apt/sources.list file for editing, where you will see a section similar to this:  
>   
> # AV LINUX KERNEL REPOSITORY *REALTIME AND LOW LATENCY PREEMPT KERNELS BY DEFAULT  
> deb http://www.bandshed.net/kernels/apt/buster principal  
>   
> To disable the repository, simply put a hash (#) before the word 'deb' so that it looks like the example below and save the text file:  
>   
> # deb http://www.bandshed.net/kernels/apt/buster principal  
>   
>  This is all that is really required to prevent APT from looking for the missing AVL Kernel Repo and no other action is required. If you wish, you can also delete that line completely, but commenting it out with the hash is enough.  
>   
>  Lastly, if you are running the MX-19/Buster version of AVL-MXE with the default 5.9 RT Kernel it came with, you can safely continue doing so; that Kernel is up to date with all security patches known at the present time. I would like to take a moment and thank you wholeheartedly on behalf of myself and the AV Linux users who have enjoyed the dynamic performance of Trulan's builds of the RT and LL kernels for many years of the project. I will always be grateful for your help and attention to detail on our behalf!  
>   
> Thanks for reading, sorry for the inconvenience!

## ABOUT THE 5.9 RT KERNEL THAT GLEN RECOMMENDS USING

I cannot find that Kernel mentioned by [Glen MacArthur](https://en.wikipedia.org/wiki/AV_Linux) among all the available source code:

<https://github.com/musical-chairs/linux/tags>

![](images/image_003.webp)

in other words, 5.9 cannot be compiled for 32 bits because the source code is not available.  

### CONCLUSION

From this reading I understand that the affected versions are the following:

<http://www.bandshed.net/kernels/apt/pool/main/l/>  

![](images/image_004.webp)

God bless you
