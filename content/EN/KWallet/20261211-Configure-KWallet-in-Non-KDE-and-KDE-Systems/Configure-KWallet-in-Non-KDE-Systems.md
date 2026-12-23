---
description: "I gave this entry its title based on two circumstances that happened to me:"
tags:
  - debian
  - mx-linux
  - linux
  - kde
alternate: ES/Kwallet/20261211-configurar-kwallet-en-no-y-si-kde-OS/Configurar-la-cartera-KWallet-en-sistemas-no-KDE
---
# How to Configure the KWallet Wallet in Non-KDE Operating Systems to Use KDE Apps like Viper Browser, etc., and Also in KDE

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-configurar-la-cartera-kwallet-de-KDE.html

---

I gave this entry its title based on two circumstances that happened to me:

**1st circumstance.-** I had installed [Debian 11 KDE](https://facilitarelsoftwarelibre.blogspot.com/2023/09/donde-descargar-debian-11-bullseye.html.html) and at one point (I don't remember which program I tried to open) a window appeared asking me for a password for the KDE Wallet Service, and I tell you that several years ago when I installed Kubuntu to see what it was like, that window appeared to me too but I didn't know what to do with it (and since I didn't find any tutorial at hand in the Operating System itself, nor could I find one on the internet, I uninstalled it and installed another Linux), but now I do know what needs to be done:

**2nd circumstance.-** I installed a non-KDE Operating System called MX Linux 21 (<https://sourceforge.net/projects/mx-linux/files/Old/MX-21.3/Xfce/>), the XFCE version, and I installed Viper Browser (sudo apt install viper-browser), and when I opened it the KDE Wallet Service appeared:

![](images/image_001.webp)

  
  


and well, this is the:

**Solution for the second circumstance,** so we have that I opened Viper Browser and that message appeared saying:

The application "**Viper-Browser**" has requested to create a new wallet named "**kdewallet**". This is used to store important information securely. Choose the new wallet type below, or press "Cancel" if you want to deny the application's request.

**Note**: In case kdewallet is not installed, install it with:
    
    
    sudo apt install kwalletmanager

I choose the second option:

"Use GPG encryption, for better protection"

and I leave that window open knowing that a new wallet named "kdewallet" will be created, and I type in the terminal:

  


### Create GPG Key

Type in the terminal:
    
    
    gpg --gen-key

it will appear in the terminal. In the following image I have entered my name:

![](images/image_002.webp)   


and I press Enter  


then the email:

![](images/image_003.webp)

  


I tell it OK:

![](images/image_004.webp)

  


then typing the passphrase to protect your new key, you have to write a password, **create it with uppercase and lowercase letters, numbers (and some difficult character)**, for example I created something like this:

Lubuntu-587903920 

![](images/image_005.webp)

  
  


but this window freezes the other windows (you will only be able to use that one), so I recommend writing the password in a notebook (or on your phone) and then typing it into the window (because afterwards it closes and you will have to repeat the process from the start):

and it will appear like this:

![](images/image_006.webp)

  


Remember to save your data. Now I click **Next** in the window:

![](images/image_007.webp)

  
  


and my GPG key appears automatically selected:

![](images/image_008.webp)

  
  

  
I click Finish, and I go look for Viper:

![](images/image_009.webp)

  
**  
**

**Note**: There is a moment when it will ask for the wallet password, it seems to be here, you must enter it

  


and finally open:

![](images/image_010.webp)

  
  


### Using KWalletManager

In MX Linux 21 XFCE version, KWalletManager is not installed, but you can install it like this:
    
    
    sudo apt install kwalletmanager
    

  


it is worth noting that MX Linux has a KDE version (<https://sourceforge.net/projects/mx-linux/files/>) and there it is installed, as well as in Kubuntu and other Linux distributions that use KDE. We open it:

![](images/image_011.webp)

  
we see that the wallet is named:

kdewallet

a name that was given automatically:

![](images/image_012.webp)

  
  


### Creating another wallet with another name

If for some reason you want to create another wallet, you must click:

File - New Wallet

![](images/image_013.webp)

  
and follow the steps

I think that with all this information the same thing that can happen in a KDE Linux Operating System can also be solved, it's just that right now I don't have one at hand to make a tutorial 

God bless you

  
  


  
  


  
