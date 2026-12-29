---
description: "How to fit a small image to the 1080p video size in Kdenlive using the Position and Zoom effect and the Distort option."
tags:
  - kdenlive
  - video editing
  - image
  - 1080p
alternate: ES/Kdenlive/20261128-ajustar-imagen-kdenlive/tamano-de-video
---
# How to fit a small image to the video size in Kdenlive

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2026/02/como-ajustar-una-imagen-pequena-al-tamano-del-video-en-kdenlive.html

---

**The problem![](images/image_001.webp)

When working in Kdenlive with a video project at **1080p (1920x1080 pixels)** resolution and inserting an image with a lower resolution, such as **1536x1024 pixels**, we find that the image does not fit completely in the video frame. When viewing it in the "Project Monitor", it appears smaller than the work area, leaving empty spaces around it.

This happens because the image has different dimensions from those of the project, and Kdenlive by default respects the image's original proportions without stretching it automatically.

## The solution in Kdenlive 25.04.3 (Windows 10)

To solve this problem and make the image fill the entire video space, follow these steps:

### 1. Add the image to the timeline

Drag your image from the clips panel to a track on the timeline.

### 2. Apply the "Position and Zoom" effect

  * Go to the **Effects** panel
  * Navigate to (in alphabetical order): Transform, Distort and Perspective > Position and Zoom  

![](images/image_002.webp)

and like this:  

![](images/image_003.webp)

  * Drag this effect onto the video or image clip on the timeline (in my case I had an image whose duration I had extended so that it would fill the entire length of the audio underneath)

### 3. Enable the "Distort" option

  * Once the effect is applied, go to the **"Effect/Composition Options"** panel
  * Look for the **"Distort"** checkbox (it is unchecked by default)
  * **Check this option**

![](images/image_004.webp)

When you enable "**Distort**", the image will be stretched and automatically fitted to the full size of the video (1920x1080), filling all the available space in the project monitor.

## Important note

The "**Distort**" option stretches the image to fit the project dimensions, which can slightly alter the original proportions if the image's aspect ratio differs from that of the video (16:9). In this specific case, the 1536x1024 image has a 3:2 aspect ratio, while the 1080p video is 16:9, so there will be a small horizontal stretch.

* * *

**Version used:** Kdenlive 25.04.3 on Windows 10  
**Project resolution:** 1920x1080 (1080p)  
**Image resolution:** 1536x1024 pixels

**Note**: If your computer has low power, it would be best to use 720p
