---
description: "How to add a user to the sudo group on Debian when the error Username Is Not In The Sudoers File. This Incident Will Be Reported appears."
tags:
  - sudo
  - sudoers
  - debian
  - permissions
  - usermod
alternate: ES/Varios/20201028-usuario-no-esta-en-sudoers/arreglar-error-en-debian
---
# Fix `Username Is Not In The Sudoers File. This Incident Will Be Reported` On Debian

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/fix-username-is-not-in-sudoers-file.html

---

If you install any Debian operating system:

<https://www.debian.org/>

Check the following URL to see how to download it:   

<https://facilitarelsoftwarelibre.blogspot.com/search/label/Descargar%20Debian>   

whether it is:

  * LXDE
  * LXQT
  * GNOME
  * KDE
  * Mate
  * Cinnamon
  * Standard
  * XFCE 

it will not come configured for elevating permissions with:

sudo

this is because it is an operating system aimed at advanced users, and for other reasons it is configured this way.   

The following image shows Debian XLQT 10 seen from the virtual machine:  

![](images/image_001.webp)  

and the thing is that without that you cannot update the software repository.

**SOLUTION**

Type in the terminal:   

    su -

and enter your superuser password, the one you used when you installed the operating system (I don't mean the user password)  

And then, as shown in the following command, you must change "usuario" for your username:  

    usermod -aG sudo usuario

If you don't know what the username is, let me explain:  

![](images/image_002.webp)  

in my case it should look like this:  

    su -
    usermod -aG sudo wachin

run it and then:  

**restart**

the PC and when you use sudo again in the terminal to run any command, for example:

sudo apt update

it will work for you  

**Note:** If you don't restart it won't work no matter what you do.  
God bless you  
