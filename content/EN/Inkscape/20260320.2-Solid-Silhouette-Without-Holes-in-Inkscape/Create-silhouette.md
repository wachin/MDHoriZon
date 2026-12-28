---
description: "When we work with logos or complex vectors in Inkscape, we sometimes run into this problem:"
tags:
  - inkscape
  - svg
alternate: ES/Inkscape/20260320.2-Silueta-sólida-d-diseño-con-huecos-dentro-Inkscape/Crear-silueta
---
# How to create a solid silhouette without holes in Inkscape (definitive solution)

![](images/Portada.webp)

When we work with logos or complex vectors in Inkscape, we sometimes run into this problem:

👉 The design has **internal holes** (such as letters, highlights or cutouts)
👉 We want to create a **clean outer outline**
👉 But everything we try respects those holes

Result:

❌ The outline comes out "perforated"
❌ The fill lets the background show through
❌ It is impossible to create a solid sticker-style base

This can happen, for example, when we trace a bitmap with **"Path > Trace Bitmap..."** and holes remain inside the resulting vector, and you can see through them

---

## 🧠 Why does this happen?

Inkscape works with what are called **compound paths**.

This means that an object is not a single shape, but several:

* An outer outline
* Internal holes (like the bite of an apple 🍎)
* Internal details (letters, highlights, etc.)

👉 And all these elements are part of the same object.

That is why:

* The fill respects the holes
* The stroke respects the holes
* The outline also respects the holes

---

## 🎯 What we really need

We do not want the original object.

We want a:

> ✅ **COMPLETE OUTER SILHOUETTE (no internal holes)**

As if we had made a solid mold behind the design.

---

## 🔥 DEFINITIVE SOLUTION (the "mold" method)

After trying multiple options, this is the method that really works:

---

### 🧨 STEP BY STEP

### 1. Duplicate the object

```
Ctrl + D
```

---

### 2. Combine the path

```
Path > Combine
```

👉 This joins all the parts into a single logical object.

---

### 3. Break the path apart

```
Path > Break Apart
```

⏳ This process can take a few seconds if the vector is complex.

---

### 💥 RESULT

Now you will get:

✔ A **complete solid silhouette**
✔ No internal holes
✔ No perforations
✔ Ready to use as a base

---

## 🧪 What just happened?

This process acts as if:

1. You had placed a solid shape behind the design
2. And then cropped that shape with the outer outline

👉 It is literally like making a **vector mold**

---

## 🎨 What can you do now?

Once you have the solid silhouette, you can:

### ✔ Create sticker-style outlines

```
Duplicate → Outset → Difference
```

### ✔ Add a white background

* White fill
* Send to back

### ✔ Prepare for printing

* Logos
* Stickers
* Screen printing
* Laser cutting

---

## ⚠️ Important note

This method works especially well when:

* The design has internal holes
* There are multiple combined paths
* The vector comes from tracing (bitmap → vector)

---

## 🏁 Conclusion

If Inkscape ever:

* Does not fill correctly
* Leaves unwanted holes
* Does not allow creating a clean outline

👉 It is not a bug.

It is the structure of the vector.

And the solution is:

> 🔥 **Combine → Break Apart**

---

## 🙌 Bonus

This trick is especially useful for:

* Graphic designers
* Logo creators
* Inkscape users
* People who make stickers or print

---

If this article helped you, share it 👍
It will surely save someone else hours of frustration.
