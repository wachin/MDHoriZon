---
description: "Checking the audio group in the Real Time Kernel: groups and adduser commands, and the limits.d/audio.conf file with rtprio 95 and memlock."
tags:
  - real time kernel
  - audio group
  - rtprio
  - memlock
  - debian
alternate: ES/Kernel/20240301-grupo-audio-kernel-real-time/verificar-configuracion
---
# Verifying the audio group in the Real Time Kernel -optional-

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/verificando-el-grupo-audio-en-el-kernel-real-time.html

---

The following are configurations I found on the internet that had to be done on old real time kernels, but on new operating systems I do not see the need to do this because it already comes done, but I leave it as a reference

### **ADD THE AUDIO GROUP**

Well, I have noticed that this already comes correctly configured, this on Debian 10 and 11 based operating systems, but as a matter of knowledge type in the terminal:

    groups

like this:  

![](images/image_001.webp)

as you can see at the arrow, the audio group is already added, it is correct. What happens is that I have read this step in many tutorials and it seems that on old Linux distributions this had to be checked because:  

### In case audio does not appear in the group, do the following

Type in the terminal, but changing it to your respective user name:  

    **sudo adduser nombredeusuario audio**

where "nombredeusuario" must be the user name.  

**HOW DO I FIND OUT MY USER NAME?:**  
It is the name that appears before the at sign in the terminal; for example, mine is:  

![](images/image_002.webp)  

That is, in my case I must type it like this in the terminal:  

    sudo adduser wachin audio

it would be like this if it had to be added:  

![](images/image_003.webp)  

### **Verify the audio group**

Since we had restarted the computer, it is necessary to verify the audio group; for this, type in the terminal:  

    groups

In my case, the audio group does appear in the list:  

![](images/image_004.webp)  

it should also appear for you

**LIMITS, verify 95**  
Type in the terminal (to open it with gedit):  

    sudo gedit /etc/security/limits.d/audio.conf

it should say this:  

@audio - rtprio 95  
@audio - memlock unlimited  

like this:  

![](images/image_005.webp)

**Part of this means:**  
rtprio = Real Time Priority 95  
memlock = Limit on memory use by audio processes "unlimited"

if so, close gedit.

**Note**: If you are curious, this file that was created above is the one we are reviewing; please read all of it:  

![](images/image_006.webp)  
