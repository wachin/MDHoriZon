---
description: "How to uninstall Android system apps from Ubuntu, Debian, Linux Mint or Deepin using adb, without root and with the necessary precautions."
tags:
  - android
  - adb
  - system apps
  - ubuntu
alternate: ES/Android/20191101-desinstalar-apps-sistema-android/ubuntu-debian-mint-deepin
---
# ANDROID: How to Uninstall System Apps from Ubuntu, Debian, Linux Mint, Deepin

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/11/android-como-desinstalar-apps-del.html

---

My phone has too many factory-installed applications that I never use, and on top of that they take up space and, worst of all, I can't uninstall them from Android; but according to what I researched, it is possible from Linux  

**1.- Install adb:**  
Put this in the terminal:  

    sudo apt-get install adb android-tools-adb

Enable USB Debugging, see the following tutorial on YouTube:  

**How to enable USB debugging - YouTube**  
[https://www.youtube.com/watch?v=w5e5aTMWgjQ](https://www.youtube.com/watch?v=w5e5aTMWgjQ)  

or  

**How to enable USB debugging on Android?**  
[https://www.jiho.com/es/recuperar-datos/habilitar-usb-depuracion-en-android.html](https://www.jiho.com/es/recuperar-datos/habilitar-usb-depuracion-en-android.html)  

**2.-** Connect your phone to your computer with the cable  

Now put the following in the terminal (the program will start):  

    adb devices

**3.-** Now you should see the list of all applications so you know their names:  

    adb shell pm list packages

with this a very large list will appear, where the machine names of the apps appear:  

![](images/image_001.webp)  

I ask you to copy everything from the terminal by selecting it all and paste it into a text editor, for example Gedit, Kate, etc:  

![](images/image_002.webp)  

give it a name and save it  

**Make a list of the applications I want to uninstall**  
What I do is copy the names of the apps I want to uninstall, which I find on my phone:  

![](images/image_003.webp)  

like these too:  

![](images/image_004.webp)  

I put them in a list:  

Galaxy Store  
Voice Recorder  
Internet  
OneDrive  
OneNote  
Papergarden  
Play Movies  

**How to find the machine names of the apps?**  
To avoid mistakes, we are going to use an application called Apk Extractor:  

APK Extractor - Apps on Google Play

[https://play.google.com/store/apps/details?id=com.ext.ui&hl=es_EC](https://play.google.com/store/apps/details?id=com.ext.ui&hl=es_EC)

Let's search for the **"Play Movies" app**

and click on the magnifying glass, let's search only for the word "Google":

![](images/image_005.webp)

and all the applications that contain it appear:

![](images/image_006.webp)

so now I know which one it is; we look for the name in the list we have in the text editor, it is this one:

com.google.android.videos  

**Note:** This part is dangerous, because by accident you could uninstall the application that is for playing videos, and then you would have to format the phone and reset it to factory settings so that this application is available again. I tell you this because if you search in the list the terminal gives you, in this case there are two names that are almost the same:

com.google.android.videos  

com.google.android.video

Now we know that the first name is for Google Play Movies because that is the icon and the English name Google Play, and the other name that ends only in video is the program that plays videos on our phone, so if we make a mistake we will be lost and we would have no choice but to factory reset the phone to have such or such an app again.

Let's do another exercise; let's search for the **Papergarden app**:

![](images/image_007.webp)

we look for the name in the list:

![](images/image_008.webp)

and as you can see, we now know that it is:

com.sam.apps.magazines.widget

**Note:** You might make a mistake when copying the name; just keep in mind that you should not copy "package:"

**How to fix the app name so you can uninstall it?**  
In the following image I show you how to replace the name with the application you want to uninstall:  

    adb shell pm uninstall -k --user 0 <el.nombre.de.su.app.a.desinstalar>

I am going to uninstall Microsoft Office, so I copy like this:  

and I put:  

    adb shell pm uninstall -k --user 0 com.google.android.videos

and with that it **will be completely uninstalled from the phone**.  

**List of machine names of all the apps to uninstall**  

com.sec.android.app.samsungapps  
com.sec.android.app.voicenote

com.sec.android.app.sbrowser  
com.microsoft.skydrive  
com.microsoft.office.onenote  
com.sam.apps.magazines.widget  

com.google.android.videos  

Although I'd better put it in a table for better understanding:  

Galaxy Store | com.sec.android.app.samsungapps  
---|---  
Voice Recorder | com.sec.android.app.voicenote  
Internet | com.sec.android.app.sbrowser  
OneDrive | com.microsoft.skydrive  
OneNote | com.microsoft.office.onenote  
Papergarden | com.sam.apps.magazines.widget  
Play Movies | com.google.android.videos  

And here I will put the commands ready to run:  

adb shell pm uninstall -k --user 0 com.sec.android.app.samsungapps  
adb shell pm uninstall -k --user 0 com.sec.android.app.voicenote  
adb shell pm uninstall -k --user 0 com.sec.android.app.sbrowser  
adb shell pm uninstall -k --user 0 com.microsoft.skydrive  
adb shell pm uninstall -k --user 0 com.microsoft.office.onenote  
adb shell pm uninstall -k --user 0 com.sam.apps.magazines.widget  
adb shell pm uninstall -k --user 0 com.google.android.videos  

God bless you and keep you so that you don't make mistakes  

**Based on:**  

How to Uninstall System Apps Without Root in Android - Make Tech Easier  
[https://www.maketecheasier.com/uninstall-system-apps-without-root-android/](https://www.maketecheasier.com/uninstall-system-apps-without-root-android/)  
