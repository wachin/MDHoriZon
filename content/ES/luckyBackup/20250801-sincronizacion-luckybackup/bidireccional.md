---
description: "Cómo configurar una sincronización bidireccional entre dos carpetas con luckyBackup, la herramienta gráfica basada en rsync, con un ejemplo real."
tags:
  - luckybackup
  - sincronización bidireccional
  - rsync
  - copias de seguridad
alternate: EN/luckyBackup/20250801-sincronizacion-luckybackup/bidirectional-synchronization-with-luckybackup
---
# Sincronización bidireccional con luckyBackup

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2025/08/sincronizacion-bidireccional-con-luckybackup.html

---

**LuckyBackup**: Es una herramienta con interfaz gráfica que se basa en rsync. Se destaca por ser **muy robusta y personalizable**. 

### Instalación

Buscarlo en synapic como:

luckyBackup   

### Cómo configurar una sincronización Bidireccional en luckyBackup

Se necesita tener dos carpetas, ejemplo:

Carpeta A

Carpeta B

ejemplo el contenido es este:

wachin@debian12:~/Documentos/prueba$ tree   
.   
├── Carpeta A   
│ ├── Circuito de guitarra electrica.md   
│ ├── Interruptor piezoeléctrico, Drum   
│ │ └── tweeter piezoeléctrico para interruptor para batería.md   
│ └── Soldar cable de micrófono a un JACK 3.5 TRRS para conectarlo a un celular.md   
└── Carpeta B   
├── Circuito de guitarra electrica.md   
├── Interruptor piezoeléctrico, Drum   
│ └── tweeter piezoeléctrico para interruptor para batería.md   
└── Multimetro, ejercicios.md   

5 directories, 6 files  

y abrir el programa y configurarlo así:

![](images/image_001.webp)

al dar clic allí, añadir las dos rutas

![](images/image_002.webp)

dar clic en Ok 

ejecutando la sincronización bidireccional en dos carpetas con luckyBackup

![](images/image_003.webp)

y funciona:

![](images/image_004.webp)

y ahora en la terminal se ven mis archivos así:

wachin@debian12:~/Documentos/prueba$ tree   
.   
├── Carpeta A   
│ ├── Circuito de guitarra electrica.md   
│ ├── Interruptor piezoeléctrico, Drum   
│ │ └── tweeter piezoeléctrico para interruptor para batería.md   
│ ├── Multimetro, ejercicios.md   
│ └── Soldar cable de micrófono a un JACK 3.5 TRRS para conectarlo a un celular.md   
└── Carpeta B   
├── Circuito de guitarra electrica.md   
├── Interruptor piezoeléctrico, Drum   
│ └── tweeter piezoeléctrico para interruptor para batería.md   
├── Multimetro, ejercicios.md   
└── Soldar cable de micrófono a un JACK 3.5 TRRS para conectarlo a un celular.md   

5 directories, 8 files  

como vemos en ambas carpetas están los mismos archivos

Este programa es semejante a [FreeFileSync](https://facilitarelsoftwarelibre.blogspot.com/search/label/FreeFileSync)  

Dios les bendiga  
