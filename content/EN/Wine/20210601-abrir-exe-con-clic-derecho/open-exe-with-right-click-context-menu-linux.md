---
description: "Add the option to open .exe executables with right click in the Linux file manager context menu using Wine."
tags:
  - wine
  - exe
  - context menu
  - mx linux
  - antix
alternate: ES/Wine/20210601-abrir-exe-con-clic-derecho/menu-contextual-linux
---
# Option to open a .exe executable with right click is missing from the Linux file manager context menu

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/06/asociar-ejecutable-exe-de-windows-con-clic-derecho-de-administradores-de-archivos.html

---

If on whatever Linux you use, whichever it may be, you want to open an .exe executable with right click:

![](images/image_001.webp)

and it does not appear, most likely it can be fixed by putting the following in the terminal:

    sudo ln -s /usr/share/doc/wine/examples/wine.desktop /usr/share/applications/

it will ask for your password, type it in

now try again and you will see that it works:

![](images/image_002.webp)

## How this works

If you are curious and want to know more in depth

In the path where all applications have their launchers:  

/usr/share/applications/

the wine launcher was not there; for some reason it was not included. This happened to me on Q4OS

You can see it by opening synaptic, or Muon, there look for the package:  

wine  

click on it and review the installed files and there is one called:  

/usr/share/doc/wine/examples/wine.desktop

![](images/image_003.webp)

its content is the following:  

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

The line:

Exec=wine start /unix %f

is the one that will tell the operating system that Wine is available in the file managers

and by doing what we did we created a symbolic link to the wine.desktop file from:  

/usr/share/doc/wine/examples/  

to:

/usr/share/applications/  

as it now looks:

![](images/image_004.webp)

and when opening the file manager and looking for any executable and right-clicking, the option to run / open with wine now appears:

![](images/image_005.webp)

**Search keywords:**

Associate a Windows executable program with right click in MX Linux or antiX 19 in file managers to launch / open / run them

Repair Wine application menu

the executable does not appear in the Wine right-click menu

## ADAPTED FROM:

_Wine is missing from the Ubuntu context menu (SOLVED)_ (undated)  _Linux-console.net_. Available at: <https://es.linux-console.net/?p=8584> (Accessed: December 19, 2023).
