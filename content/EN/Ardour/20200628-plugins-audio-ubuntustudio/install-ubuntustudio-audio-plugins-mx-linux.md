---
description: "Install the UbuntuStudio audio plugins on MX Linux, with the package list and an example of using them with Ardour and JACK."
tags:
  - ubuntustudio
  - audio plugins
  - mx linux
  - ardour
  - jack
alternate: ES/Ardour/20200628-plugins-audio-ubuntustudio/mx-linux-con-ardour
---
# Install the UbuntuStudio audio plugins on MX Linux (example of using them with Ardour)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/10/plugins-de-autio-de-ubuntustudio-para-mx-linux.html

---

Edited 20250604: In UbuntuStudio many plugins are installed by default; if you used an Ubuntu flavour other than UbuntuStudio, you could also install them with the package:

**ubuntustudio-audio-plugins**  
<https://packages.ubuntu.com/bionic/ubuntustudio-audio-plugins>

but on reviewing this entry I see that bionic is no longer available, but we can search like this:

<https://packages.ubuntu.com/ubuntustudio-audio-plugins>

there we will see the active distributions that contain that package, which we can download and unpack with a right click:  

![](images/image_001.webp)

and inside this package is the control file that contains the list of all the packages it installs:

ubuntustudio-audio-plugins_0.178_i386/DEBIAN/control

this file shows all the packages:

![](images/image_002.webp)

## Installation list of the UbuntuStudio plugins for MX Linux

You could install all the plugins, but do not do it:

    sudo apt install abgate aeolus amb-plugins autotalent \  
         blepvco calf-plugins caps cmt csladspa drumkv1 \  
         dssi-host-jack dssi-utils eq10q fil-plugins \  
         fluidsynth-dssi foo-yc20 ghostess hexter \  
         invada-studio-plugins-ladspa invada-studio-plugins-lv2 \  
         ir.lv2 jconvolver lv2vocoder mcp-plugins mda-lv2 \  
         omins rev-plugins rubberband-ladspa samplv1 swh-lv2 \  
         swh-plugins synthv1 tap-plugins vco-plugins vocproc \  
         wah-plugins whysynth x42-plugins zita-at1 zita-lrx \  
         zita-mu1 zita-resampler zita-rev1  

**Note:** I remove blop from this list because it uninstalls Audacity.  

I made this tutorial to use some of those plugins with Ardour together with JACK, for the following tutorial:

**Install a Real-Time Kernel on MX Linux to use with Jack Audio Connection Kit (JACK)**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>  

Look there by searching for the title (in the browser use Ctrl + F to search for words):

The UbuntuStudio audio plugins

because not all plugins are user-friendly; many of them do not have an understandable graphical interface, and what matters more is that they work well.

God bless you
