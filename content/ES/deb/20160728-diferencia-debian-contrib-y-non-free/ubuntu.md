---
description: "Qué son las secciones contrib y non-free de Debian y a qué repositorios de Ubuntu (restricted y multiverse) corresponden."
tags:
  - debian
  - ubuntu
  - repositorios
  - software libre
  - paquetes
alternate: EN/deb/20160728-diferencia-debian-contrib-y-non-free/debian-contrib-non-free-and-ubuntu
---
# Cuál es la diferencia entre Debian contrib y non-free y cómo corresponde con Ubuntu

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2016/05/cual-es-la-diferencia-entre-debian.html

---

**RESUMEN**  
Soy usuario de [UbuntuStudio](http://ubuntustudio.org/) y se que hay otra distribución muy buena que se llama [Deepin Linux](https://www.deepin.org/?language=en), y de ella se podían instalar programas para Ubuntu 14.04 y luego salió 16.04 y ya no sabía donde estaban los paquetes, además sucedió algo, que Deepin ya no usa más los packages de Ubuntu para sus versiones nuevas sino los de Debian, así que tuve que investigar para saber cual es la diferencia y dónde es que están.  
Los paquetes de Deepin Linux algunos muy pocos (los que no tienen tantas dependencias) se pueden instanar en Ubuntu 16.04, están aquí:  

<http://packages.deepin.com/deepin/pool/>  

![](images/image_001.webp)  

De los paquetes de ellos sirven:  

**FFmulticonverter 1.7.2**  
<http://packages.deepin.com/deepin/pool/main/f/ffmulticonverter-dmo/>  

**VMware**  
<http://packages.deepin.com/deepin/pool/non-free/v/vmware-workstation-install/>  
(pero eso creo que nadie lo va a usar, es de pago, quién sabe cuánto costará, para eso yo uso Virtualbox. Pero bueno creo que este post servirá cómo educativo. Además solo disponible en 64 bits)  

**La siguiente es una traducción usando[Google Translate](https://translate.google.com/) y correjida por mi:**  

"En pocas palabras, se trata de lo que significan las  

**Divisiones de archivos de Ubuntu**:  

1) **main**: Software libre, apoyado oficialmente por Canonical  

2) **universe**: Software libre, no soportado por Canonical  

3) **restricted**: Software No libre apoyado oficialmente por Canonical (incluye principalmente controladores de dispositivos, entre otros)  

4) multiverse: Software No libre no soportado por Canonical (flashplugin-no libre viene por aquí)  

**Debian tiene estas divisiones:**  

1) **main**: Todo el Software libre que sigue a la DFSG ([Debian Free Software Guidelines](https://www.debian.org/social_contract.es.html))  

2) **contrib**: Software libre que sigue DFSG pero depende de software no libre.  

3) **non-free**: Todos los tipos de software no libre que no sigue las DFSG.  

Dado que Debian no diferencia entre los paquetes en la base de apoyo (ya que todos los programas están respaldados por la comunidad de Debian), paquetes de **contrib y non-free** corresponden a **restricted** / **multiverse** en Ubuntu. Por defecto, todos los contrib y paquetes no libres entran Multiverse cuando se sincronizan. Si Canonical tiene la intención de apoyar a ellos, ellos se mueven a restringido."  

Hasta allí la traducción. Aquí colocaré una captura de pantalla de synaptic donde se ve que en mi laptop se están usando unos controladores no libres:  

![](images/image_002.webp)  

En mi laptop Dell Inspiron 1750 sin bcmwl-kernel-source no tendría Wi-fi  

**Fuente:**  
What is the difference between Debian contrib & non-free and how it corresponds to Ubuntu? - Ask Ubuntu  
<http://askubuntu.com/questions/27513/what-is-the-difference-between-debian-contrib-non-free-and-how-it-corresponds>
