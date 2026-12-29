---
description: "Cómo instalar el Kernel Low Latency que usa Ubuntu Studio en una distribución basada en Ubuntu, con synaptic y los paquetes de ubuntustudio."
tags:
  - kernel low latency
  - ubuntu
  - jack
  - synaptic
  - ubuntustudio
alternate: EN/Kernel/20240428-kernel-low-latency/install-low-latency-kernel-on-ubuntu
---
# Instalando el Kernel Low Latency en una Distro basada en Ubuntu

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/instalando-el-kernel-low-latency-en-un-ubuntu-y-derivados.html

---

Si ustedes quieran instalar JACK en una distrubución basada en Ubuntu que no sea UbuntuStudio (las razones pueden ser que no les gustara como es UbuntuStudio). Por el momento lo siguiente no lo voy a a poder poner completo y no se si luego lo pueda hacer, pero dejo esta información porque en cualquiera de las Distros basadas en Ubuntu en los repositorios está el Kernel Low Latency el cual es el mismo que usa Ubuntu Studio, ejemplo he elejido el de focal:

<https://packages.ubuntu.com/focal/linux-lowlatency>

![](images/image_001.webp)

solo deben buscar en synaptic esos kernel e instalarlo, tambien hay unos paquetes de ubuntustudio con todas las configuraciones solo de instalar, se llaman:

ubuntustudio-default-settings

ubuntustudio-lowlatency-settings

**Nota:** Puede que falte alguno en esta lista, pero ustedes pueden buscar en Google

lo pueden buscar entre la siguiente busqueda:

<https://packages.ubuntu.com/search?keywords=ubuntustudio>

### También me gustaría que vieran la siguiente entrada que hice:

**Cómo instalar y usar Jack Audio Connection Kit (JACK) + Ardour y sus plugins con los Kernel de Tiempo Real de Debian o AV Linux**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

tal vez algo de allí podría servirles para entender qué es Jack y cómo funciona
