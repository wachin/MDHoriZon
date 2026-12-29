---
description: "How to set up a bidirectional synchronization between two folders with luckyBackup, the rsync-based graphical tool, with a real example."
tags:
  - luckybackup
  - bidirectional synchronization
  - rsync
  - backups
alternate: ES/luckyBackup/20250801-sincronizacion-luckybackup/bidireccional
---
# Bidirectional synchronization with luckyBackup

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2025/08/sincronizacion-bidireccional-con-luckybackup.html

---

**LuckyBackup**: It is a tool with a graphical interface that is based on rsync. It stands out for being **very robust and customizable**. 

### Installation

Look for it in synaptic as:

luckyBackup   

### How to configure a bidirectional synchronization in luckyBackup

You need to have two folders, for example:

Carpeta A

Carpeta B

for example, the content is this:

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

and open the program and configure it like this:

![](images/image_001.webp)

when clicking there, add the two paths

![](images/image_002.webp)

click Ok 

running the bidirectional synchronization in two folders with luckyBackup

![](images/image_003.webp)

and it works:

![](images/image_004.webp)

and now in the terminal my files look like this:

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

as we can see, the same files are in both folders

This program is similar to [FreeFileSync](https://facilitarelsoftwarelibre.blogspot.com/search/label/FreeFileSync)  

God bless you  
