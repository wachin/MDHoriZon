---
description: "If you have a computer with Windows 10 and want to try Linux without removing your current system, this tutorial will guide you step by step to install MX Linux 23…"
tags:
  - mx-linux
  - linux
  - grub
  - github
alternate: ES/Linux-junto-a-Windows/20260317-Instalar-MX-23-a-Win-10-Laptop-UEFI/Dual-Boot-PFSLEE
---

# 🐧 Install MX Linux 23 alongside Windows 10 (Dual Boot) UEFI | Complete step-by-step guide

If you have a computer with Windows 10 and want to try Linux without removing your current system, this tutorial will guide you step by step to install **MX Linux 23 in dual boot** safely (it can also work for newer versions of MX Linux, but I do not know whether certain options in the Installer change).

This procedure was tested on an HP Pavilion laptop, but **you can apply it to other machines** with similar configurations.




---

# ⚠️ IMPORTANT BEFORE CONTINUING

Before making any changes:

* Back up your important files
* This process modifies the disk partitions
* If done incorrectly, there is a risk of data loss

---

# 🖥️ ENVIRONMENT USED IN THIS TUTORIAL

* Operating system: **Windows 10 Home**
* Linux distribution: **MX Linux 23**
* Machine: **HP Pavilion laptop**
* Hard drive: 1 TB
* Boot mode: **UEFI**
* Partition table: **GPT**

💡 Note: Although this tutorial uses this **HP Pavilion laptop**, you can apply it to other computers with UEFI and GPT.

---

# 💾 PREPARING THE BOOTABLE USB DRIVE

To install MX Linux you need a bootable USB.

This tutorial used:

* SanDisk 16 GB USB flash drive
* Ventoy installed on the USB [https://facilitarelsoftwarelibre.blogspot.com/2021/12/creando-pendrive-usb-multiboot-con-ventoy-desde-linux.html](https://facilitarelsoftwarelibre.blogspot.com/2021/12/creando-pendrive-usb-multiboot-con-ventoy-desde-linux.html)
* MX Linux 23 ISO copied onto it

---

## DOWNLOAD MX LINUX

Download the ISO from the official MX Linux 23 page:

[https://sourceforge.net/projects/mx-linux/files/Old](https://sourceforge.net/projects/mx-linux/files/Old)

Newer versions of MX Linux here: [https://sourceforge.net/projects/mx-linux/](https://sourceforge.net/projects/mx-linux/)

---

## 🔄 Alternative methods

You can also use:

* Rufus
* Balena Etcher
* Other bootable USB creators

---

# 🧱 SHRINKING THE PARTITION IN WINDOWS

From Windows:

1. Right-click the Windows logo and click **Disk Management**
2. Select the main drive (C:)
3. Click **Shrink Volume**
4. Visit my page [https://wachin.github.io/windows-disk-shrink-simulator/](https://wachin.github.io/windows-disk-shrink-simulator/) and follow the steps explained there
5. Free up space (in this case ~366 GB were left)

Result:

* **Unallocated** space for Linux

---

# 🔁 BOOT MENU

When starting from the USB, choose the key for your laptop so you can boot from the USB; you will need to look that up on the internet, and when you manage it, you will see options such as:

* USB (UEFI) → ✔ CORRECT
* USB (Legacy) → ❌ DO NOT use

Always choose:

👉 **UEFI: name of the USB drive**

Menu of the "Boot Manager - Boot Options Menu":

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjjwyCjL-53QOO_8aDKUQOqaEgtWDfiBUJIYf9Gv3n0t3Tu1Ql-zW6s7xQvu7JGZ6RR6Jt_8QrFgsW0iscM2FUToQSYrVBsj9vvpkrNGF-NyoR9u-vOVfPTnQ5mh968WSbqnf4FHZXQjzdBSMcYW-nXWC4DYroun3E0Qwzm-awSp0gBB_zYZfXvuBIOYN0/s16000-rw/Menu%20de%20arranque.jpg =740x)

---

## 📌Note: What is GiB?

Linux shows the size in **GiB (Gibibytes)** instead of GB.

* 1 GiB = 1.073 GB approximately

This is normal. GiB and GB are not exactly the same, but in everyday use the difference is usually small

---

# 🔧 CREATING THE PARTITION IN LINUX

From the Live USB, click **Install** on the Desktop:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhzUkyB37RQjBd5sZIygsWiX99wAvt3uCQN4yBN2puLkcONOzd_DeBxWJdekLNwXxSuJfuNl9KbVBgNyFvQdBXflMbYBgDGt0oyXR0d1pTc-yp48MRaSqwdkA5FTVXNfRjia09gbaVV0twZMEGXZxNSUs9UZCM_uKyagF-7CZCdNSMuiNbhF7U8DdAA2ZU/s16000-rw/Menú%20Instalar%20en%20Escritorio%20de%20MX%20Linux.png =640x)

 and the window will open; review it, click Next until you get to the point where, in my case, it looks like this:
 
![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjDGK2rIE9xsvwmpV-Sq58iIVFaqqOK0PmYCUjgzXcAyNo59Egc9stBOxQllL1jqZzImUt_ZnLdtuo-kNraB9-pO1yzrYjtBTmeO6AHBNGtaZnZfh8CHbfM1aeNEJlJaeXnkWJ-sGNYHBXkPv8sMGGBKOMjZwUqeDAOPW-FurjeRkqF4_jOBzSwQArfn88/s16000-rw/No%20aparece%20la%20partición%20con%20espacio%20no%20asignado.png =640x)

as you can see, the partition with unallocated space does not appear

|         Device         |   Size   | Use For |  Label  | Encrypt | Format | Check |
| ---------------------- | -------- | ------- | ------- | ------- | ------ | ----- |
| sda                    | 931.5 GB |         |         |         | GPT    |       |
| ├─ sda1                | 100.0 MB |         |         |         | FAT32  |       |
| ├─ sda2                | 16.0 MB  |         |         |         |        |       |
| ├─ sda3                | 564.5 GB |         |         |         | ntfs   |       |
| └─ sda4                | 559.0 MB |         |         |         | ntfs   |       |
| sdb                    | 14.3 GB  |         |         |         | DOS    |       |
| ├─ sdb1                | 14.3 GB  |         | Ventoy  | 🔒      | exfat  |       |
| └─ sdb2                | 32.0 MB  |         | VTOYEFI |         | FAT16  |       |
| Virtual devices        |          |         |         |         |        |       |
| ├─ sdb1                | 14.3 GB  |         |         |         |        |       |
| └─ ventoy              | 2.2 GB   |         |         |         |        |       | 

as you can see, the partition with unallocated space that I left for Linux is not there, and for it to appear, click the button on the bottom right of GParted:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhJ9TRmWAmjBx2dpha0cfjO8tW-Y2vhAKj7Cx1RmxfN7fcJIMrYpte_QXCJVdJbPMi8-thAmkF56nf0twCBe9sd7vO0HNuQFiGyZrlIDkuXCif68fKgm4NHItHaYFEbtttw5Zfa_my4uIicQAh9qTBudu-conEgYmlxQYMVWbm1BdNFAOMxGKP3wWfGW8Q/s16000-rw/Mostrar%20campos%20avanzados.png =640x)

then the steps are these:

1. Open **GParted**
2. Locate the unallocated space (unallocated)
![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiz7nNTTjXbrZDCYNY71wsI7ds8VCTaCDNr133bDz6O4lNrW2_XP5w7YrSymGLbtiyj2P4bdNnlZ0dXWO-5l9E6q-cBOfDryjvkhSryCdksHdg-mwnqFqiuqMiV-5G58eESGxSV4FxSxt2MEhHYl-_oGwuPXmtdo6stfGQbysGIzeoZWvSsv8bFWeGxGDU/s16000-rw/Espacio%20no%20localizado,%20visto%20en%20Gparted.png =640x)

3. Create a new partition; to do this, right-click and click **New**:

* Type: **ext4**
* Leave space for SWAP: Shrink it a little; leave more than twice the space of your RAM so the system can hibernate using SWAP. On the laptop where I was doing this, the RAM is 4 GB and I left 8 GB for it, but it can be 5 GB and it will be perfectly fine (this is explained in the video)

it ends up like this:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjzOP66dvJj4yBwfAlWJ6XT_sLGHhyphenhyphen7pcjIBjFGXB6O5EXbumUKdVOqEL3MTD43V3IUBn6v_YnYU8aYiYrbRFf37iE-EB4jIrK9s3uHWYZSsnFxfDV2iauaSi02rPnc2tw_jhDmRRezSxRQl9kNFkEDMuu2dH2pQ9Q6wH3ggcc0xZ1JsOrnBruKuQ04xzc/s16000-rw/Particion%20con%20espacio%20no%20asignado,%20ahora%20visible.png =640x)

|         Device         |     Size     | Use For  |    Label    | Encrypt |  Format  | Check |
| ---------------------- | ------------ | -------- | ----------- | ------- | -------- | ----- |
| sda                    | 931.5 GB     |          |             |         | GPT      |       |
| ├─ sda1                | 100.0 MB     |          |             |         | FAT32    |       |
| ├─ sda2                | 16.0 MB      |          |             |         |          |       |
| ├─ sda3                | 564.5 GB     |          |             |         | ntfs     |       |
| ├─ **sda5**            | **358.3 GB** |          | **mxlinux** |         | **ext4** |       |
| ├─ **sda6**            | **8.1 GB**   | **swap** | **swap**    |         | **swap** |       |
| └─ sda4                | 569.0 MB     |          |             |         | ntfs     |       |
| sdb                    | 14.3 GB      |          |             |         | DOS      |       |
| ├─ sdb1                | 14.3 GB      |          | Ventoy      | 🔒      | exfat    |       |
| └─ sdb2                | 32.0 MB      |          | VTOYEFI     |         | FAT16    |       |
| Virtual devices        |              |          |             |         |          |       |
| ├─ sdc1                | 14.3 GB      |          |             |         |          |       |
| └─ ventoy              | 2.2 GB       |          |             |         |          |       |

---

# ⚙️ INSTALLING MX LINUX

Start the installer and configure:

## Partitions

* Reuse EFI Partition (FAT32, ~100MB) → **ESP**
* ext4 Partition → **/** (root)
* **SWAP**: if you want to hibernate, it is advisable to leave a swap partition of a size similar to or larger than the RAM. In this tutorial, since the laptop had 4 GB of RAM, I left 8 GB of swap.

**Note:** If someone has 32 GB of RAM, they should not think they need 64 GB of swap; they can set 33 GB and it will work.


⚠️ **Note:** Do not format the EFI partition because we are going to reuse it

It ends up like this:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj5IAmsRapDzpNGIdxQxD8jtz2lNnaGtiozwJBWTAZ3DH9mVgYr1kPDU0mVVNqS_I6Pmq-UnUwJVuQMOraGWp3__CsaPCvhI2CNi7CYbe8XlxU8OMtbugqFM5aD18PUvfjOOux-sM6gH9_8DJ5-hUPUzu9ZM3NUkLWOQ8VrSG4rdm7tDFs-oDChPX-J6lQ/s16000-rw/Así%20deben%20quedar%20configuradas%20las%20particiones.png =640x)

|         Device         |   Size   | Use For  |  Label  | Encrypt | Format | Check |
| ---------------------- | -------- | -------- | ------- | ------- | ------ | ----- |
| sda                    | 931.5 GB |          |         |         | GPT    |       |
| ├─ sda1                | 100.0 MB | **ESP**  |         |         | FAT32  |       |
| ├─ sda2                | 16.0 MB  |          |         |         |        |       |
| ├─ sda3                | 564.5 GB |          |         |         | ntfs   |       |
| ├─ sda5                | 358.3 GB | **/**    | mxlinux |         | ext4   |       |
| ├─ sda6                | 8.1 GB   | **swap** | swap    |         | swap   |       |
| └─ sda4                | 569.0 MB |          |         |         | ntfs   |       |
| sdb                    | 14.3 GB  |          |         |         | DOS    |       |
| ├─ sdb1                | 14.3 GB  |          | Ventoy  | 🔒      | exfat  |       |
| └─ sdb2                | 32.0 MB  |          | VTOYEFI |         | FAT16  |       |
| Virtual devices        |          |          |         |         |        |       |
| ├─ sdc1                | 14.3 GB  |          |         |         |        |       |
| └─ ventoy              | 2.2 GB   |          |         |         |        |       |

With it configured like this, now we can continue with the installation

---

## GRUB

It will be installed automatically on:

```
/dev/sda
```

---

# ⚠️ IMPORTANT MESSAGE DURING INSTALLATION

If you see a message like:

> "This computer uses EFI…"

check these two things:

* That you booted the USB drive in **UEFI** mode and not in Legacy mode
* That you are reusing Windows' EFI partition as **ESP** in the Installer

In my case the EFI partition was **sda1**, but on other computers it may have another name, for example **sda2** or similar. What matters is not the partition number, but identifying the **FAT32** partition marked as **EFI/ESP** and reusing it as **ESP**, without formatting it.

---

# ✅ FINAL RESULT

After installing and rebooting:

The GRUB menu will appear with:

```
MX Linux
Advanced options
Windows Boot Manager
```

You will be able to choose between:

* MX Linux
* Windows 10

---

# ⚠️ IMPORTANT RECOMMENDATION: DISABLE FAST STARTUP

On Windows 10 it is advisable to disable **Fast Startup** before or after installing MX Linux in dual boot.

## Why should it be disabled?

Because Windows, when Fast Startup is enabled, does not shut down completely. Instead of fully closing the system, it leaves the disk in a state similar to partial hibernation.

This can cause problems in Linux such as:

* The Windows partition appears locked or in an unsafe state
* Linux can only mount the NTFS partition in read-only mode
* Errors when trying to copy or modify files on the Windows partition
* Risk of data corruption if mounting the partition is forced
* Problems in the shared boot between Windows and Linux

In short: Windows does not completely "let go" of the disk, and Linux detects it as something dangerous.

## How to disable it in Windows 10

1. Press `Win + R`
2. Type `control` and press Enter
3. Go to **Hardware and Sound**
4. Open **Power Options**
5. Click **Choose what the power buttons do**
6. Click **Change settings that are currently unavailable**
7. Look for the option **Turn on fast startup (recommended)**
8. Uncheck it
9. Save the changes

## Additional recommendation

After disabling **Fast Startup**, shut down Windows normally using **Shut down**, not just **Restart**, so that the change is applied correctly.

## Important note

If in Linux you ever try to open the Windows partition and a warning appears indicating that the NTFS partition is in an unsafe state, it is almost always because Windows did not shut down completely or still has Fast Startup enabled.

# 🎯 CONCLUSION

With this procedure you can:

* Keep Windows
* Install MX Linux
* Learn Linux without risks

This method works on most modern computers with:

* UEFI
* GPT

---

# 💬 Was this helpful?

If this tutorial helped you:

* Share it
* Leave me a comment
* Support free software

---
