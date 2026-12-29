---
description: "Which URL of a Blogger image to copy to reuse it in another post: the src attribute, not the href, and how to control its size."
tags:
  - blogger
  - images
  - url
  - html
  - src
alternate: ES/Blogger/20250801-url-imagen-en-blogger/href-o-src
---
# 📌 Which URL should I use to reuse an image in Blogger: href or src?

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2025/08/que-url-debo-usar-para-reutilizar-una-imagen-en-blogger-href-o-src.html

---

If you have ever wanted to use an image from a previous post in a new post on your **Blogger** blog, or if you simply want to use one of those images, you have surely run into a dilemma:

Should I copy the link URL (`href`) or the image source URL (`src`)?

Let's clear this up once and for all.

* * *

#### 🔍 The common scenario

Imagine you have a post with an image inserted. By the way, always upload the image from the insert image button so that the image extension appears in the URL;

![](images/image_001.webp)

and the HTML code looks like this:

    <p>Ejemplo de imagen:</p><p>20250823-220544 QT5 Dev Enviroment.png</p><div class="separator" style="clear: both; text-align: center;"><a href="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0GQK0QwqspWmlHFZ00W11IeuCtrR7QPit-wXc-9tzqu1K6kNu1ipkaWGjTN2FjFFf7NFoRKQhZvEGkAiU-rlNCXkr9gzfvE9rs88JlMv-Ey9xOk-GERaYyGxED66BjrDp9VHnDTQw3Vt4-YR_Yk32Bleqh_cGws0zmfArsOhFzeflmJkAbZOHR1Gh1_0/s712/20250823-220544%20QT5%20Dev%20Enviroment.png" style="margin-left: 1em; margin-right: 1em;"><img border="0" data-original-height="712" data-original-width="658" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0GQK0QwqspWmlHFZ00W11IeuCtrR7QPit-wXc-9tzqu1K6kNu1ipkaWGjTN2FjFFf7NFoRKQhZvEGkAiU-rlNCXkr9gzfvE9rs88JlMv-Ey9xOk-GERaYyGxED66BjrDp9VHnDTQw3Vt4-YR_Yk32Bleqh_cGws0zmfArsOhFzeflmJkAbZOHR1Gh1_0/s16000/20250823-220544%20QT5%20Dev%20Enviroment.png" title="20250823-220544 QT5 Dev Enviroment" /></a></div><br />

And now you want to use **that same image** in another post. Which URL should you copy?

* * *

#### ✅ The answer: Use the `src` URL

The **correct URL** is the one that appears in the **`src`** attribute of the `<img>` element.  
This is the one that points directly to the **image file hosted on Google's servers** (which Blogger uses for storage).

> ✅ **`src`** = **Source**. It is the real location of the image.

The `href` URL, on the other hand, is only a link to a **viewing page** for the image (for example, a page where the image is shown at full size). It is not the image itself.

* * *

#### 🛠️ How to reuse the image

  1. **Copy the URL from the `src` attribute**:

    https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0GQK0QwqspWmlHFZ00W11IeuCtrR7QPit-wXc-9tzqu1K6kNu1ipkaWGjTN2FjFFf7NFoRKQhZvEGkAiU-rlNCXkr9gzfvE9rs88JlMv-Ey9xOk-GERaYyGxED66BjrDp9VHnDTQw3Vt4-YR_Yk32Bleqh_cGws0zmfArsOhFzeflmJkAbZOHR1Gh1_0/s16000/20250823-220544%20QT5%20Dev%20Enviroment.png

  2. In your new post, insert the image using this HTML code:

    <img src="TU_URL_AQUÍ" alt="Descripción de la imagen" style="max-width: 100%; height: auto;" />

For example:

        <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0GQK0QwqspWmlHFZ00W11IeuCtrR7QPit-wXc-9tzqu1K6kNu1ipkaWGjTN2FjFFf7NFoRKQhZvEGkAiU-rlNCXkr9gzfvE9rs88JlMv-Ey9xOk-GERaYyGxED66BjrDp9VHnDTQw3Vt4-YR_Yk32Bleqh_cGws0zmfArsOhFzeflmJkAbZOHR1Gh1_0/s16000/20250823-220544%20QT5%20Dev%20Enviroment.png"   
             alt="xinput-plus en Linux Debian 12" 
             style="max-width: 100%; height: auto; display: block; margin: 0 auto;" />

This code will make the image look good on all devices and centered if you want.

* * *

#### 💡 Extra tip: Control the size

The `=s16000` suffix in the URL indicates that Blogger serves the image at a maximum size of 16000px (which is huge). You can change it to optimize:

  * `=s800` → image up to 800px wide (ideal for blogs).
  * `=s1600` → high quality, but heavier.
  * Unmodified → original size.

Example:

    ...=s800

This reduces the page weight and improves performance.

### How to use these images in a markdown file with [VNote](https://facilitarelsoftwarelibre.blogspot.com/search/label/VNote)

Copy the link and in the place of the Markdown in VNote where you want it to go press: "Ctrl + V" and this window will appear:

![](images/image_002.webp)

and it will look like this:

![](images/image_003.webp)

* * *

#### ✅ Conclusion

When you want to reuse an image from a previous post on Blogger, **always use the URL from the `src` attribute**, not the `href` one. It is the most direct, efficient and safe way to show the image in another post, without having to upload it again.

God bless you
