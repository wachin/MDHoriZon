---
description: "Experience installing FFQueue from source on 32-bit MX Linux 21: it compiles with wxGTK, but the program does not add videos."
tags:
  - ffqueue
  - mx linux
  - source code
  - compilation
  - ffmpeg
alternate: ES/FFQueue/20221028-ffqueue-desde-codigo-fuente/falla-en-mx-21
---
# I installed FFQueue from source on 32-bit MX Linux 21 but it does not work

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/05/instalar-ffqueue-desde-codigo-fuente-en-mx-linux.html

---

Installing FFQueue on 32-bit MX Linux 21, after having installed it I realize that it does not add videos, but if someone manages to make it work please let me know  

![](images/image_001.webp)

The following is a translation using Google Translator of the program information on the page:

<http://ffqueue.bruchhaus.dk/>

**Translation:**

FFQueue is (another) graphical user interface for FFMpeg with comprehensive support for both the basic features and the more advanced features such as filtergraphs. FFQueue makes it easy to create multiple jobs and process them as a single queue. FFQueue can sort out the most significant output from FFMpeg and display it in the graphical console and save it to an HTML-based (color-coded) logfile for easy review when the queue has been processed.

FFQueue is available in 32-bit and some of its main features are:

  * Process multiple encoding jobs
  * Progress indication with remaining time
  * Create reusable (or temporary) presets for easy job creation
  * Batch creation for multiple jobs (Drag & Drop support)
  * Autodetect subtitles or audio from external files
  * Two-pass encoding with handling of temporary files
  * Create thumbnails and/or mosaics through presets or the Thumb make tool
  * Specify a custom command-line (with or without preset) to cover all FFMpeg functionality
  * Display advanced stream information for media files
  * Easy burn-in of subtitles (both text and bitmap based subtitles are supported)
  * Make video from images (create slideshow) with optional audio track
  * Concatenate multiple media files (audio/video) into a single file
  * Two-pass video stabilization (using vidstab* filters)
  * Solid support for FFMpeg filtergraphs (see below)
  * Support for both 32-bit and 64-bit FFMpeg   

FFQueue has built-in support for the following filtergraphs:

  * Box blur
  * Color balance (adjust shadow, midtone and highlight)
  * Color overlay (place a colored box anywhere)
  * Curve adjust (color)
  * Color matrix
  * Crop
  * Deinterlace
  * Dejudder
  * Deshake
  * Drop duplicated frames
  * Flip & mirror
  * Frame stepping
  * Hue/Saturation/Brightness
  * HQ Denoise 3D
  * Interlace
  * Invert colors
  * Lens correction
  * Noise
  * Pad to size
  * Perspective
  * Posterize
  * Remove logo
  * Rotate
  * Scale (resize)
  * Sharpen (or soften)
  * Swap U & V plane
  * Transpose
  * Vignette
  * Watermark (overlay image)
  * Bandpass
  * Bandreject
  * Change tempo
  * Channel remapping
  * Delay channels
  * Echo
  * Equalizer (10 band)
  * Flanger
  * Headphonize
  * Highpass
  * Lowpass
  * Normalization
  * Phaser
  * Resample
  * Volume and Tone (gain, bass & treble)
  * Custom filter (audio & video)

Many of the filters can be time-limited from and to a specific time index. processed.

# Installation from source  

Now let's go with the installation. The following steps are based on the FFQueue compilation guide:

<https://github.com/bswebdk/FFQueue/blob/master/BUILD-GUIDE.TXT>

Install dependencies`   
`

    sudo apt install libwxgtk3.0-gtk3-dev make autoconf automake

**Note:** On my computer I have other compilation tools installed

Now put in a terminal one by one:

    git clone https://github.com/bswebdk/FFQueue  
    cd FFQueue  
    autoreconf --install  
    mkdir build  
    cd build  
    ../configure  
    make  
    sudo make install

I'll include a screenshot:

![](images/image_002.webp)

**then when running make**

![](images/image_003.webp)

and it returns the following (it took about 15 minutes to compile)

![](images/image_004.webp)

# To launch

You can search among all the applications

![](images/image_005.webp)

or you can also launch it from the terminal:

    ffqueue

![](images/image_006.webp)

# Usage tutorial

See at:

<http://ffqueue.bruchhaus.dk/Documentation.aspx>

# Uninstall

To uninstall it you must be in the folder:

build

there you must put:

    sudo make uninstall

God bless you
