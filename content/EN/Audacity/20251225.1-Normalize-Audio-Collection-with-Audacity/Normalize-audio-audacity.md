---
description: "This tutorial teaches you how to equalize the volume of many audio files (for example worship songs, sermons or music) without losing quality and without distortion."
tags:
  - audacity
  - audio
  - mp3
alternate: ES/Audacity/20251225.1-normalizar-audios-colección-con-Audacity/Normalizar-audio-audacity
---
# 🎧 How to normalize a collection of MP3 audios using Audacity (professional method)

![](images/Portada.webp)

This tutorial teaches you how to **equalize the volume of many audio files** (for example worship songs, sermons or music) without losing quality and without distortion.

The goal is for all audios to have **the same perceived volume**, even if they were recorded at different times and under different conditions.

---

## 🧰 Necessary tools

1. **Audacity 3.7.5 or higher**
2. **MediaInfo** (to see the real bitrate of each MP3)

MediaInfo is important because it lets us know whether a file is:

* 128 kbps
* 192 kbps
* 256 kbps
  etc.

That lets us **export with exactly the same quality** and avoid degrading the audio.

---

## 📂 Step 1 — Analyze a reference audio

Look in your collection for an audio that sounds good and has good volume.

1. Right-click the file
2. Open it with **MediaInfo**
3. Check its bitrate (for example: 256 kbps)

This audio will be your **volume guide**.

---

## 🎚 Step 2 — Configure Audacity to use RMS

Open Audacity.

Go to:

```
View → Show RMS in Waveform
```

RMS stands for **Root Mean Square** and shows how loud the sound is perceived on average, in a way much closer to the human ear.

This will let you compare the audios visually.

---

## 📥 Step 3 — Import the reference audio

Drag or import the good-quality audio into Audacity.

Observe:

* How tall it looks
* How full the RMS waves are

That will be your visual pattern.

---

## 📥 Step 4 — Import a low-volume audio

Now import one of the old audios or one that sounds low.

You will see that:

* The waves are smaller
* The RMS is much lower

That is what we are going to fix.

---

## 🔊 Step 5 — Amplify the audio

1. Press **Ctrl + A** (select all)
2. Go to:

```
Effects → Volume and Compression → Amplify
```

3. Check **"Allow clipping"**
4. Start with values such as:

   * 1.5
   * 2.0
   * 2.3

Click **Apply**

---

## 👁 Step 6 — Compare with the good audio

Look at the RMS of the corrected audio and compare it with the reference audio.

If it is:

* Too high → reduce the value
* Too low → increase it a little

This is done by **eye and ear**, not by numbers.

---

## 💾 Step 7 — Export without losing quality

Click on:

```
File → Export → MP3
```

Now, very important:

In **Bit Rate Mode** choose:

```
Constant (CBR)
```

And set the **same value** you saw in MediaInfo:

* If it said 128 kbps → export at 128
* If it said 256 kbps → export at 256

This prevents the file from losing quality or changing size unnecessarily.

---

## 🔁 Step 8 — Overwrite safely

Export the file into the same folder to replace the original.

⚠️ But **beforehand** you must have a backup of the entire collection.

That protects you if something goes wrong.

---

## 🔄 Step 9 — Repeat with the whole collection

Go file by file:

1. Import
2. Amplify
3. Compare RMS
4. Export

That way they will all have a uniform volume.

---
