---
description: "Cómo copiar las plantillas de presentación de WPS Office de los MUI en inglés o chino al MUI es_ES para que aparezcan con la interfaz en español."
tags:
  - wps office
  - plantillas de presentación
  - español
  - linux
alternate: EN/WPS-Office/20200428-plantillas-wps-no-aparecen/wps-office-presentation-templates-missing-in-spanish
---
# Las Plantillas WPS Office Presentation Linux no aparecen cuando se pone la interfaz en español

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/01/las-plantillas-wps-office-presentation.html

---

Cuando WPS Office Presentation está en inglés si aparecen las plantillas para las usar en nuestras presentaciones, pero cuando se pone la interfaz del programa en español éstas desaparecen.  

En la siguiente con la interfaz en inglés estando en la pestaña "**Design** ":  

![](images/image_001.webp)  

verá que si aparecen:  

![](images/image_002.webp)  

pero cuando usted le cambia el idioma a la aplicación, ejemplo al español:  

**Cómo instalar WPS Office 2019 (32 y 64 bits), poner en español + Diccionario de Corrección Ortográfica Español-España en Linux (Ubuntu, Debian, Fedora, OpenSuse, etc)**  
<https://facilitarelsoftwarelibre.blogspot.com/2019/10/como-instalar-wps-office-2019-32-y-64.html>  

desaparecen los temas estando en la pestaña "**Diseños** ":  

![](images/image_003.webp)  

**La solución** es copiarlas del [MUI](https://es.wikipedia.org/wiki/Interfaz_de_Usuario_Multiling%C3%BCe) en Inglés y pegarlas al MUI que estemos usando. Para hacer eso rápido ponga en la terminal:  

**Instalar Plantillas del MUI en_US** _(ingés Estados Unidos)_**en el MUI es_ES** _(español España)._ Lo siguiente lo pude hacer en [WPS Office 2019 v11.1.0.8392](https://facilitarelsoftwarelibre.blogspot.com/2019/10/como-instalar-wps-office-2019-32-y-64.html) :  

     cp -r /opt/kingsoft/wps-office/office6/mui/en_US/templates/presentationdesigns/ ~/.local/share/Kingsoft/office6/mui/es_ES/templates/

**Nota:** En la versión WPS Office 11.1.0.11698 no están esas plantillas en el MUI en inglés:

![](images/image_004.webp)

**Instalar Plantillas del MUI zh_CN** _(Chino_ _Hong Kong)_**en el MUI es_ES**  

    cp -r /opt/kingsoft/wps-office/office6/mui/zh_CN/templates/presentationdesigns/ ~/.local/share/Kingsoft/office6/mui/es_ES/templates/

![](images/image_005.webp)

Reinicie la aplicación (si la tenía abierta cierrela y vuelvala a abrir), y ahora sí, aparecen:  

![](images/image_006.webp)  

**Instalación manual**  
Si desea hacerlo navegando manualmente hagalo así  

en su administrador de archivos diríjase hasta:  

/opt/kingsoft/wps-office/office6/mui/en_US/templates/presentationdesigns/  

copie todos esos archivos y peguelos en:  

.local/share/Kingsoft/office6/mui/es_ES/templates/  

para ello debe aplastar "Ctrl + H" (ese atajo para Nautilus y otros como Caja, etc, y para Dolphin "Alt + .") para ver los archivos ocultos y poder llegar hasta allí.  

y lo mismo con:  

/opt/kingsoft/wps-office/office6/mui/zh_CN/templates/presentationdesigns/  

y peguelos en:  

.local/share/Kingsoft/office6/mui/es_ES/templates/  

**MODO DE USO DE LOS TEMAS**  
Aquí ven que he usado uno:  

![](images/image_007.webp)  

voy a añadir una nueva   

![](images/image_008.webp)  

queda así:  

![](images/image_009.webp)  

le da clic derecho y allí podrá elegir cual de las plantillas desea usar en tal sección:  

![](images/image_010.webp)  

Dios les bendiga
