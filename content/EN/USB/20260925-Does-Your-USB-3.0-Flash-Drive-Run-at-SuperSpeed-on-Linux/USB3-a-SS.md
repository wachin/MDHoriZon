---
description: "I have been in the GNU/Linux world since 2007 and, despite the time and experience, technology always finds ways to surprise us about…"
tags:
  - usb
  - flash drive
  - linux
  - terminal
alternate: ES/USB/20260925-Tu-pendrive-USB-3.0-funciona-a-velocidad-SuperSpeed-en-Linux/USB3-a-SS
---
# Does your USB 3.0 flash drive really run at SuperSpeed on Linux? How to check from the terminal

![](images/Portada.webp)

I have been in the GNU/Linux world since 2007 and, despite the time and experience, technology always finds ways to surprise us about details we usually take for granted.

Recently I connected a USB 3.0 flash drive to a USB 3.0 SS (SuperSpeed) port on my computer and a reasonable question came to mind: **Is the system really negotiating the speed at USB 3.0, or did it stay limited to USB 2.0? And more importantly, does the actual read and write speed reflect what the label promises?**

If you have ever asked yourself the same question, in this tutorial I show you how to diagnose the speed of your USB devices from the terminal in a simple way.

---

## 1. Check the link speed with `lsusb -t`

The first step is not to measure transfer speed, but to verify **at what speed the port and the flash drive have negotiated at the hardware level**.

Open your terminal and run:

```bash
lsusb -t

```

This command shows the USB device tree and its active drivers. If you first connect a USB 2.0 device and then a USB 3.0 one to the same physical port, you will notice something very interesting in the output:

```text
/:  Bus 001.Port 001: Dev 001, Class=root_hub, Driver=xhci_hcd/12p, 480M
    |__ Port 001: Dev 006, If 0, Class=Mass Storage, Driver=usb-storage, 480M
...
/:  Bus 002.Port 001: Dev 001, Class=root_hub, Driver=xhci_hcd/6p, 5000M
    |__ Port 001: Dev 002, If 0, Class=Mass Storage, Driver=usb-storage, 5000M

```

### How to interpret this result?

* **xHCI controller:** USB 3.0 controllers (`xhci_hcd`) create two virtual *Root Hubs* to manage the bus:
* **Bus 001 (480M):** Manages the USB 2.0 lines (High Speed, theoretical maximum of 480 Mbps).
* **Bus 002 (5000M):** Manages the USB 3.0 lines (SuperSpeed, theoretical maximum of 5000 Mbps or 5 Gbps).


* **The `5000M` value:** If your flash drive appears grouped on the **5000M** bus, it means the hardware, the internal wiring, and the operating system have successfully negotiated the link at **USB 3.0 SuperSpeed**.

---


### 2. Measure the actual READ speed with `hdparm`

Just because the link is negotiated at 5 Gbps does not mean the physical memory of your flash drive reaches that figure. Some budget USB drives use slower components.

Before running the test, we must list the connected storage devices with the `lsblk` command:

```bash
lsblk

```

In the terminal you will get output similar to this:

```text
NAME   MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
sda      8:0    0 447,1G  0 disk 
├─sda1   8:1    0   100M  0 part /boot/efi
└─sda5   8:5    0 231,5G  0 part /
sdb      8:16   1  57,3G  0 disk 
└─sdb1   8:17   1  57,3G  0 part /media/USB-DATA

```

#### ⚠️ Pay attention to the difference between `/dev/sdb` and `/dev/sdb1`!

* **`/dev/sdb` (The whole disk):** It is the physical device as a whole.
* **`/dev/sdb1` (The partition):** It is the logical division inside the flash drive where your files reside and which is mounted at `/media/USB-DATA`.

The `hdparm` command evaluates hardware performance at a low level, so **we must point to the whole disk (`/dev/sdb`) and NOT to the partition (`/dev/sdb1`)**:

```bash
sudo hdparm -tT /dev/sdb
```

**Note:** Here in this command you have to enter the password, because if you do not enter it the test cannot be run.

You will get output like this:

```text
/dev/sdb:
 Timing cached reads:   10850 MB in  1.99 seconds = 5452.02 MB/sec
 Timing buffered disk reads: 194 MB in  3.02 seconds =  64.18 MB/sec

```

* **`Timing cached reads`:** Measures reading from the system's RAM cache (evaluates your processor and memory performance).
* **`Timing buffered disk reads`:** It is the **actual physical read speed** of the flash drive.

> **Key fact:** On USB 2.0, the real practical limit rarely exceeds **30 to 40 MB/s**. If you get values above **60 MB/s**, you have definitive proof that you are reading at USB 3.0 speeds.

---

*(Note: In section 3 with `dd`, the test is done by navigating to `/media/USB-DATA`, which corresponds to the mounted partition `sdb1`).*
---

## 3. Measure the actual WRITE speed with `dd`

Measuring write speed is crucial because writing to a flash memory chip requires complex block-erase operations that tend to be quite a bit slower.

To measure write speed by copying a temporary 1 GB file, navigate to the folder where your USB is mounted (for example `/media/USB-DATA`) and run:

```bash
dd if=/dev/zero of=test_escritura.tmp bs=1M count=1000 status=progress conv=fdatasync && rm test_escritura.tmp

```

Example result:

```text
1048576000 bytes (1,0 GB, 1000 MiB) copied, 55,3205 s, 19,0 MB/s

```

### Why do I get ~19 MB/s of write speed if I am on USB 3.0?

It is completely normal. On entry-level or general-consumer USB drives:

* **Reading** usually ranges between 60 and 100 MB/s.
* **Writing** usually stays between 15 and 25 MB/s due to the lack of high-speed cache (DRAM) in the flash drive's controller.

---

## Conclusion

1. **`lsusb -t`** tells you whether the flash drive **connects** as USB 3.0 (`5000M`).
2. **`hdparm`** tells you how fast the device **reads**.
3. **`dd`** shows you the actual speed at which it **writes**.

With these three commands you can easily diagnose whether a port or flash drive is failing, or simply whether the manufacturer saved costs on the memory chip's speed. Linux's terminal never lies!
