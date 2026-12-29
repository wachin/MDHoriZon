---
description: "Use FreeFileSync to compare two folders and send only the new files from one to the other, with preview and safe synchronization."
tags:
  - freefilesync
  - synchronization
  - folder comparison
  - backups
  - new files
alternate: ES/FreeFileSync/20260928-freefilesync-comparar-sincronizar/archivos-nuevos
---
# FreeFileSync to compare and synchronize the files of two directories, sending only the new ones from one side to the other

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2026/01/freefilesync-para-comparar-sincronizar-para-enviar-los-nuevos-archivos-a-la-carpeta-principal.html

---

FreeFileSync is one of the best free tools for keeping two folders **identical** (ideal for your backups on Linux, macOS or Windows). 

### Download

[Download the Latest Version - FreeFileSync](https://freefilesync.org/download.php)

# 1. What FreeFileSync does

FreeFileSync compares two folders and detects:

Situation| Example  
---|---  
New file| Exists only in one folder  
Modified file| Same name, different content  
Deleted file| No longer exists on one side  
Conflict| Changed on both sides  

Then you decide what to do with each one.

# Recommendation 

Before doing anything with this program with:

  * backups on USB or external disk
* * *

# 2. Choose the folders to compare

In this tutorial I explain that I have two folders, the main one where I have several praise music files in mp3 and I have several praises, and I have another one in which I have new ones, but there are some files that may be duplicated, so all the files that are new I will send with this program to the main folder, to do this

  1. I open **FreeFileSync**
  2. There are two panels:

     * **Left** → Source folder (in my case a main folder)
     * **Right** → Destination folder (folder that contains new files)

  3. click on **Browse** (folder icon) on each side  
Example:

         Left:  C:\Users\wachi\OneDrive\Música\Volumen de fe
         Right:    C:\Users\wachi\OneDrive\Música\Adoración

![](images/image_001.webp)

* * *

# 3. Configure it to only send new files from the right to the left

Now I open the gear icon and click on:

"Copy new item to right"

![](images/image_002.webp)

until it stays on:

"Do nothing"

and it stays like this for me:

![](images/image_003.webp)

and I click on Ok and then 

# 4. Compare the folders

Press the big button:

> **Compare**

FreeFileSync will analyze both folders.

with this configuration it will show me the new files on the right, which, if I click the Synchronize button, it will send to the left

* * *

# 5. Run the synchronization

When I am sure I am ready:

Press:

> **Synchronize**

A confirmation window appears

click on **Start**

FreeFileSync will start copying files.

* * *

# 6. Safety: simulation before copying

Before touching real files you can use:

> **Synchronize → Show Preview**

That way you see exactly what it is going to do without risk.

* * *
