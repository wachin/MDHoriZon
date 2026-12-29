---
description: "How to fix the KDE Connect error when user-places.xbel cannot be saved, by changing the file ownership with sudo chown and restarting the computer."
tags:
  - kde connect
  - user-places.xbel
  - file permissions
  - kde
alternate: ES/KDE-Connect/20190228-kde-connect-no-funciona/error-user-places-xbel
---
# KDE Connect does not work, error in user-places.xbel

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/01/no-funciona-kde-connect-error-en-user.html

---

If this message ever appears to you:  
![](images/image_001.webp)  
which says:  

"It has been impossible to save bookmarks in /home/wachin/.local/share/user-places.xbel. The reported error has been: The existing file /home/wachin/.local/share/user-places.xbel is not writable. This error message will only be shown once. The cause of the error, possibly a full hard disk, needs to be corrected as soon as possible."  

I found the solution here:  

**Error user-places.xbel cannot be saved • KDE Community Forums**[https://forum.kde.org/viewtopic.php?f=66&t=131030](https://forum.kde.org/viewtopic.php?f=66&t=131030)  
![](images/image_002.webp)  

I am going to explain this to you as follows. You need to know what your username is  

**HOW DO I KNOW WHAT MY USERNAME IS?:**  
It is the name that comes before the at sign in the terminal; for example, mine is:  
![](images/image_003.webp)  
now, copy this into a text editor:  

sudo chown $USER:$USER /home/tuusuario/.local/share/user-places.xbel   

and replace where it says "tuusuario" with your username; in my case it looks like this:  

sudo chown $USER:$USER /home/wachin/.local/share/user-places.xbel   

and I must enter this in the terminal like this:  

    sudo chown $USER:$USER /home/wachin/.local/share/user-places.xbel

and it will ask you for the password and I must enter it and that's it; restart your computer and then KDE Connect will work correctly  

**Note:** I suspect you cannot have both dolphin and dolphin4 installed and that this may cause some problem; better to have only one (because I do tests, I had both; now I only keep one, just in case)  

God bless you  
