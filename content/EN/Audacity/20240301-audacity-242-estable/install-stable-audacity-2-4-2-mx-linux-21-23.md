---
description: "Install stable Audacity 2.4.2 from the Debian repositories on MX Linux 21 and 23, locking the 2.3.5 version that freezes."
tags:
  - audacity
  - mx linux 21
  - mx linux 23
  - synaptic
  - apt-mark
alternate: ES/Audacity/20240301-audacity-242-estable/evitar-cuelgue-repo
---
# Install the stable version of Audacity 2.4.2 on MX Linux 21, 23 because the one from the repositories freezes

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/instalar-version-estable-audacity-242-en-mx-linux-21-bloqueando-la-325.html

---

As of March 13, 2024, version 2.3.5 is in the MX Linux 21 repositories (in addition to the one that comes with MX Linux 23), which I installed as shown in the following image:

![](images/image_001.webp)

but when I use this version it freezes on [MX Linux 21 32-bit](https://sourceforge.net/projects/mx-linux/files/Old/), so I am going to install the previous one

### Disable the MX repositories in Synaptic

To do so, there in Synaptic click on:

**Settings - Repositories**

there uncheck the repo

![](images/image_002.webp)

it should look like this:

![](images/image_003.webp)

and reload the repositories and uninstall Audacity, the packages:

audacity

audacity-data

![](images/image_004.webp)

if the two packages do not appear, close Audacity and open it again and search for:

audacity

and install it, it is the stable version from the [Debian repositories](https://packages.debian.org/bullseye/audacity), not from [MX Linux](https://mxrepo.com/mx/repo/pool/main/a/audacity/):

![](images/image_005.webp)

after installing it, select the two packages there (if they do not appear, close Synaptic and open it again and search for audacity again) and lock version 2.4.2:

![](images/image_006.webp)

the version should be locked like this:

![](images/image_007.webp)

now close Synaptic

### **Block the Audacity version in apt**

Now we must lock the Audacity version in apt, we do it like this **(close Synaptic if you had it open):**

     sudo apt-mark hold audacity audacity-data

with which it is locked or pinned:

![](images/image_008.webp)

and welcome back Audacity 2.4.2, totally stable and not freezing all the time:

![](images/image_009.webp)

### Restore the MX repositories in Synaptic

Open Synaptic, the MX repositories in Synaptic must be left as they were:

![](images/image_010.webp)

and reload

### To see all the packages that are on hold

If you want to see the held or locked packages, type in the terminal:

    sudo apt-mark showhold

This is if we want to see which ones they are in order to leave them as they were.

### Unlock the version in apt

If in the future you need to unlock it, to leave it as it was and let the program update, put this in the terminal:  

    sudo apt-mark unhold audacity audacity-data

then update the repositories and proceed normally

God bless you
