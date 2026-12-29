---
description: "Cómo desinstalar aplicaciones del sistema Android desde Ubuntu, Debian, Linux Mint o Deepin usando adb, sin root y con las precauciones necesarias."
tags:
  - android
  - adb
  - aplicaciones del sistema
  - ubuntu
alternate: EN/Android/20191101-desinstalar-apps-sistema-android/uninstall-android-system-apps-from-linux
---
# ANDROID: Cómo Desinstalar Apps del sistema de desde Ubuntu, Debian, Linux Mint, Deepin

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/11/android-como-desinstalar-apps-del.html

---

Mi celular tiene demasiadas aplicaciones instaladas de fábrica y nunca las uso y más que me ocupan espacio y lo peor no las puedo desinstalar desde Android, pero según investigué si se puede desde Linux  

**1.- Instalar adb:**  
Poner en la terminal:  

    sudo apt-get install adb android-tools-adb

Active la Depuración USB, vea el siguiente tutorial en Youtube:  

**Como activar la depuracion USB - YouTube**  
[https://www.youtube.com/watch?v=w5e5aTMWgjQ](https://www.youtube.com/watch?v=w5e5aTMWgjQ)  

o  

**¿Cómo habilitar la depuración USB en Android?**  
[https://www.jiho.com/es/recuperar-datos/habilitar-usb-depuracion-en-android.html](https://www.jiho.com/es/recuperar-datos/habilitar-usb-depuracion-en-android.html)  

**2.-** Conecte su celular con el cable a su ordenador  

Ahora ponga en la terminal lo siguiente (se iniciará el programa):  

    adb devices

**3.-** Ahora debe ver la lista de todas las aplicaciones para que sepa cual es su nombre:  

    adb shell pm list packages

con esto aparecerá una lista muy grande, allí aparecen los nombres máquina de las Apps:  

![](images/image_001.webp)  

les pido que de la terminal copien seleccionando todo y lo copien a un editor de texto, ejemplo Gedit, Kate, etc:  

![](images/image_002.webp)  

pongale un nombre y guardela  

**Hacer una lista de las aplicaciones que quiero desinstalar**  
Yo lo que hago es copiar los nombres de las Apps que quiero desinstalar las cuales las encuento en mi celular:  

![](images/image_003.webp)  

como estas también:  

![](images/image_004.webp)  

en una lista las pongo:  

Galaxy Store  
Grabadora  
Internet  
OneDrive  
OneNote  
Papergarden  
Play Películas  

**¿Cómo buscar los nombres máquina de las Apps?**  
Para evitar equivocaciones vamos a usar una aplicación que se llama Apk Extractor:  

APK Extractor - Apps en Google Play

[https://play.google.com/store/apps/details?id=com.ext.ui&hl=es_EC](https://play.google.com/store/apps/details?id=com.ext.ui&hl=es_EC)

Vamos a buscar la **App "Play Películas"**

y clic en la lupa, vamos a buscar sólo la palabra "Google":

![](images/image_005.webp)

y me aparecen todas las aplicaciones que la contienen:

![](images/image_006.webp)

entonces ya se cual es, buscamos el nombre en la lista que tenemos en el editor de texto, es esta:

com.google.android.videos  

**Nota:** Esta parte es peligrosa, pues por accidente se podría desinstalar la aplicación es que es para reproducir videos y allí si habría que formatear el celular y dejarlo de fabrica para que otra vez esté disponible esa aplicación. Le digo esto porque si usted busca en la lista que le da la terminal en este caso hay dos nombres que son iguales:

com.google.android.videos  

com.google.android.video

Ahora sabemos que el primer nombres es para Google Películas porque ese es el icono y el nombre en inglés Google Play, y el otro nombre que termina sólo en video es el programa que reproduce los videos en nuestro celular, así que si nos equivocaremos estaremos perdidos y no nos quedaría más que formatear de fabrica el celular para tener otra vez tal o cual App.

Hagamos otro ejercicio, vamos a buscar la **App Papergarden**:

![](images/image_007.webp)

buscamos el nombre en la lista:

![](images/image_008.webp)

y como ven ya sabemos entonces que es:

com.sam.apps.magazines.widget

**Nota:** Tal vez podrían equivocarse al copiar el nombre, sólo desen cuenta que no hay que copiar "package:"

**¿Cómo arreglar el nombre del App para poder hacer la desinstalación?**  
En la siguiente imagen le muestro cómo debe reemplazar el nombre con la aplicación que usted desea desinstalar:  

    adb shell pm uninstall -k --user 0 <el.nombre.de.su.app.a.desinstalar>

yo voy a desinstalar Microsoft Office así que copio así:  

y pongo:  

    adb shell pm uninstall -k --user 0 com.google.android.videos

y con eso se **desinstalará totalmente en el celular**.  

**Lista de nombres máquina de todas las Apps a desinstalar**  

com.sec.android.app.samsungapps  
com.sec.android.app.voicenote

com.sec.android.app.sbrowser  
com.microsoft.skydrive  
com.microsoft.office.onenote  
com.sam.apps.magazines.widget  

com.google.android.videos  

Aunque mejor lo pondré en una tabla para mejor comprensión:  

Galaxy Store | com.sec.android.app.samsungapps  
---|---  
Grabadora | com.sec.android.app.voicenote  
Internet | com.sec.android.app.sbrowser  
OneDrive | com.microsoft.skydrive  
OneNote | com.microsoft.office.onenote  
Papergarden | com.sam.apps.magazines.widget  
Play Películas | com.google.android.videos  

Y aquí pondré los comandos listos para ejecutarlos:  

adb shell pm uninstall -k --user 0 com.sec.android.app.samsungapps  
adb shell pm uninstall -k --user 0 com.sec.android.app.voicenote  
adb shell pm uninstall -k --user 0 com.sec.android.app.sbrowser  
adb shell pm uninstall -k --user 0 com.microsoft.skydrive  
adb shell pm uninstall -k --user 0 com.microsoft.office.onenote  
adb shell pm uninstall -k --user 0 com.sam.apps.magazines.widget  
adb shell pm uninstall -k --user 0 com.google.android.videos  

Dios les bendiga y les guarde para que no se equivoquen  

**Basado en:**  

How to Uninstall System Apps Without Root in Android - Make Tech Easier  
[https://www.maketecheasier.com/uninstall-system-apps-without-root-android/](https://www.maketecheasier.com/uninstall-system-apps-without-root-android/)  
