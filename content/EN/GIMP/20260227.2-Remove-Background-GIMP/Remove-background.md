---
description: "I have an image of a keyboard but I only want the keyboard, and remove everything else (outlines) and have the background become transparent."
tags:
  - gimp
alternate: ES/Gimp/20260227.2-Fondo-transparente-GIMP/Quitar-fondo
---
# How to remove the background of an image in GIMP and leave it transparent (Step by step)

> I have an image of a keyboard but I only want the keyboard, and delete everything else (outlines) and have the background be transparent. But when I use the eraser it doesn't become transparent."

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgB-rog5z74dQqfZJr0VsvZ_AcD7EDpsvCZc_FO5XwN1GXNkcZb6hLiGqSiA2xyw4aJM9Zjsd7E4YmOwnuOtblqnrdRWpnZu5yCn4g9eyqUHiK7A905ySQit9ea9dtCNVh-Q-xtrrixJpk/s640-rw/01.2+Logitech+k400r+con+efecto+shutter+sombra+al+rededor.png)

🔴 **The main reason is that my image had no alpha channel.**
Without an alpha channel, the eraser paints white… but does NOT create real transparency.

---

# ✅ SOLUTION WITH THE ERASER STEP BY STEP IN GIMP

---

## 🔹 STEP 1 — Open the image

This method is very accurate because it lets you erase any part you need to erase

1. Open **GIMP**  
2. Go to **File → Open**  
3. Select the image, click **Select → All**  

---

## 🔹 STEP 2 — ADD ALPHA CHANNEL (⚠️ THIS IS THE KEY STEP)

- Go to the menu **Layer → Transparency → Add Alpha Channel**

👉 Now you can use the eraser and it will create real transparency (you will see the gray/white checkered background).

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtjTubzq5ALgjDqUXDdwEva2IAqaykt7wbUXs6gk4q9AgTXfu8q25Cm5HnjJ7_E6PUvy6jkCd31v9TR13IHmj4ScOTLP1kMU-2ygiiRSLKDKCpW1MUqr9OIUH5uWvDtvC6FBPuXoE9jZo/s640-rw/02+Logitech+k400r.png)

---


# ✅ OTHER SOLUTIONS


# 🔹 Delete everything you click on

You have 2 methods depending on the type of background:

---

## 🟢 Method A (single-color background)

1. Go to **Tools → Selection Tools → Fuzzy Select**
2. Click on the background
3. Press **Delete**

* Click on other parts of the background
* Delete again

---

## 🟡 Method B (more complex background)

1. Use the **Free Select (lasso)** tool
2. Carefully trace around the keyboard
3. Go to **Select → Invert**
4. Press **Delete**

---

# 🔹 EXPORT CORRECTLY (VERY IMPORTANT)

If you save as JPG → you will lose transparency.

You must:

1. **File → Export As…**
2. Change the extension to **.png** (supports alpha transparency)
3. Click **Export**
4. Confirm

---

# ❗ WHY WASN'T THE ERASER WORKING?

Because your image probably:

* Was JPG
* Had no alpha channel
* The eraser only painted white

Without an alpha channel, real transparency does NOT exist.

---
