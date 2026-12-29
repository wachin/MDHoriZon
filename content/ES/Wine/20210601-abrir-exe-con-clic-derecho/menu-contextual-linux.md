---
description: "Añade la opción de abrir ejecutables .exe con clic derecho en el menú contextual de los administradores de archivos de Linux con Wine."
tags:
  - wine
  - exe
  - menú contextual
  - mx linux
  - antix
alternate: EN/Wine/20210601-abrir-exe-con-clic-derecho/open-exe-with-right-click-context-menu-linux
---
# No aparece en el administrador de archivos de Linux abrir ejecutable .exe con clic derecho en el menú contextual

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/06/asociar-ejecutable-exe-de-windows-con-clic-derecho-de-administradores-de-archivos.html

---

Si en algún Linux que usted use, sea cual fuere usted quiera abrir un ejecutable .exe con clic derecho:

![](images/image_001.webp)

y no aparece, lo más seguro es que se puede arreglar poniendo en la terminal lo siguiente:

    sudo ln -s /usr/share/doc/wine/examples/wine.desktop /usr/share/applications/

le pedirá su contraseña, pongasela

ahora inténtelo de nuevo y verá que funciona:

![](images/image_002.webp)

## Cómo funciona esto

Si usted es curioso y desea saber más a fondo

En la ruta donde todas las aplicaciones tienen sus lanzadores:  

/usr/share/applications/

no estaba el lanzador de wine, por alguna razón no fue incluido. Esto me sucedió en Q4OS

Usted puede ver al abrir synaptic, o Muon allí buscar el paquete:  

wine  

dar clic y reviso los archivos instalados y hay uno que se llama:  

/usr/share/doc/wine/examples/wine.desktop

![](images/image_003.webp)

el contenido de este es el siguiente:  

[Desktop Entry]  
Type=Application  
Name=Wine Windows Program Loader  
Name[ar]=منظومة واين لتشغيل برامج وندوز  
Name[cs]=Zavaděč programů pro Wine  
Name[de]=Wine Windows-Programmstarter  
Name[es]=Wine Cargador de programas de Windows  
Name[lt]=Wine Windows programų paleidyklė  
Name[nl]=Wine Windows programmalader  
Name[sv]=Wine Windows Programstartare  
Name[ro]=Wine - Încărcătorul de programe Windows  
Name[ru]=Wine - загрузчик Windows программ  
Name[uk]=Wine - завантажувач Windows програм  
Name[fr]=Wine - Chargeur de programmes Windows  
Name[ca]=Wine - Carregador d'aplicacions del Windows  
Name[pt]=Carregador de aplicativos Windows Wine  
Name[pt_br]=Carregador de aplicativos Windows Wine  
Name[it]=Wine Carica Programmi Windows  
Name[da]=Wine, Programstarter til Windows-programmer  
Name[nb]=Wine - for kjøring av Windows-programmer  
Name[nn]=Wine - for køyring av Windows-program  
Name[sr]=Wine - дизач Windows програма  
Name[sr@latin]=Wine - dizač Windows programa  
Name[tr]=Wine - Windows programı yükleyicisi  
Name[hr]=Wine - dizač Windows programa  
Name[he]=Wine — מריץ תכניות Windows  
Name[ja]=Wine Windowsプログラムローダー  
**Exec=wine start /unix %f**  
MimeType=application/x-ms-dos-executable;application/x-msi;application/x-ms-shortcut;  
Icon=wine  
NoDisplay=true  
StartupNotify=true  

La línea:

Exec=wine start /unix %f

es la que le dirá al sistema operativo que está disponible Wine en los administradores de archivos

y al hacer lo que hicimos creamos un enlace simbólico del archivo wine.desktop de:  

/usr/share/doc/wine/examples/  

hacia:

/usr/share/applications/  

así como ahora se ve:

![](images/image_004.webp)

y al abrir el administrador de archivos y buscar cualquier ejecutable y dar clic derecho ahora ya aparece la opción para ejecutar / abrir con wine:

![](images/image_005.webp)

**Palabras clave de busqueda:**

Asociar un programa ejecutable de windows con clic derecho en MX Linux o antiX 19 en los administradores de archivos para lanzarlos / abrirlos / ejecutarlos

Reparar menu de aplicaciones Wine

el menú de Wine con clic derecho no aparece el ejecutable

## ADAPTADO DE:

_Falta vino en el menú contextual de Ubuntu (SOLUCIONADO)_ (sin fecha)  _Linux-console.net_. Disponible en: <https://es.linux-console.net/?p=8584> (Consultado: el 19 de diciembre de 2023).
