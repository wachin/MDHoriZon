---
description: "Comparison of HD and FHD video compression between Kdenlive and Clipchamp, with recommended bitrates for VLC 3 and uploading to social media."
tags:
  - kdenlive
  - clipchamp
  - video compression
  - vlc
  - bitrate
alternate: ES/Kdenlive/20180701-video-de-kdenlive-y-clipchampcom/usar-resultados-de-comparacion-para-comprimir
---
# Excellent Kdenlive and clipchamp.com video compression: use comparison results to compress videos in VLC 3

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/07/kdenlive-tiene-buena-compresion-de.html

---

When you upload edited videos to YouTube or Facebook, what you want is for them to upload as fast as possible, and for this it is necessary that they have a small file size.  
I upload videos to some Facebook pages and for me it is very important that they are small but still look good. Kdenlive compresses them and keeps good visual quality, but one by one; it has no way to convert several at once.  

**For this research, mediainfo is necessary**  
Install the mediainfo program:  

    sudo apt-get install mediainfo

now, in order for the right-click option to appear in your file manager, close it and open it again.  

The following is the default Generic configuration of the MP4 codec for HD 720p (1280x720). In:  

Project / Project Settings  

![](images/image_001.webp)  
I choose "HD 720p 30 fps":  

![](images/image_002.webp)  

**I explain:** I choose 30 fps because my SAMSUNG GALAXY J5 phone records that way; I can verify this by right-clicking the original video and viewing it in mediainfo:  

![](images/image_003.webp)  
(Do this on some video from whatever source you record with: camera, phone, camcorder, Handycam, etc.)  

we can also see the information inside Kdenlive:  
![](images/image_004.webp)  

Click on: "Clip Properties":  

![](images/image_005.webp)  

and clicking on Render:  

![](images/image_006.webp)  
**Note:** If you read there it says "**Generic (HD for web, mobile devices...)** " and that is what I need for the purpose of uploading videos to the web, but as fast as possible.  

**1.- MP4 - the dominating format (H264/AAC)**.- It is the video format I use because I often upload videos to YouTube and they [recommend it](https://support.google.com/youtube/answer/4603579?hl=es-419)  
**2.-** "**More options** " In the image above, if you click on more options, it will appear as in the image below:  

![](images/image_007.webp)  

there by default it is 23, and that default value is very good for all the videos you are going to upload (whether HD or FHD, -I explain below-).  

**DEFAULT QUALITY 23 OF THE VIDEOS AS OBSERVED IN MediaInfo**  
Right-click the video resulting from a render in Kdenlive and try to open it with mediainfo. For a video I have, it appears like this:  

![](images/image_008.webp)  

it says **2658 kb/s**, which is also equal to **2658 kbps.** Now then, with ALL this in mind and necessary so that there is NO confusion, let's go with the following:  

**COMPARING KDENLIVE COMPRESSION WITH CLIPCHAMP'S**  
Clipchamp is an online service that lets us compress videos and have them look very good, but the free version puts a watermark on them:  

**<https://clipchamp.com/es/video-compressor>  

I will use this online service because it is one of the best, and we are going to make a comparison (let's learn from the best):  

**HD VIDEO COMPRESSION COMPARISON: Kdenlive Vs. Clipchamp**  
I recorded a video on my SAMSUNG GALAXY J5 with [HD](https://es.wikipedia.org/wiki/Alta_definici%C3%B3n) (High Definition) quality. I recommend uploading HD to YouTube and Facebook because it is much faster if you have to upload many. The following image is from my phone, showing how I recorded the video:  

![](images/image_009.webp)  

After compressing the video in Clipchamp and also processing it in Kdenlive, the result obtained:  

![](images/image_010.webp)  

and viewing its information with mediainfo is the following:  

![](images/image_011.webp)  
**Note:** If you want to see this photo better, right-click and open it in a new tab.  

**HD results: tabulated comparison between the ORIGINAL video, Kdenlive and Clipchamp**  

HD (1280x720)| ORIGINAL| Kdenlive| Clipchamp  
---|---|---  
Size MB| 18.2| 6.1| 5.4  
Video Bit rate kbps| 11900| **3907**| **3374**  
**Audio Bit rate kbps**| 256| **160**| **128**  

With this result, it seems good to me to leave the values a little lower than Kdenlive and Clipchamp, setting the Video to **3200 kbps **and using **128 kbps **for the audio and thus upload it to Facebook or YouTube  

**This value obtained is very useful for me** because I can use it to compress videos with VLC 3:

Convert and compress several (multiple) videos with VLC (video conversion on Linux, Windows, MAC)

<https://facilitarelsoftwarelibre.blogspot.com/2018/07/convertir-comprimir-varios-videos-con.html>  

**FHD (1920x1080) VIDEO COMPRESSION COMPARISON: Kdenlive Vs. Clipchamp**  
I recorded a video on my SAMSUNG GALAXY J5 with [Full HD](https://es.wikipedia.org/wiki/1080p) quality, that is, FHD (but as I explained above, I generally record in HD because it is faster to upload; well, I do not have a super fast internet connection, but I made this tutorial because maybe some of you have a fast internet connection and can use it there). The following image is from my phone, showing how I recorded the video:  

![](images/image_012.webp)  
After compressing the video in Clipchamp and also processing it in Kdenlive  

but be careful not to get confused when editing the video in Kdenlive, because there is a difference between HD and FHD; in Kdenlive make sure it is right:  

![](images/image_013.webp)  

the result obtained and viewing its information with mediainfo is the following:  

![](images/image_014.webp)  
**Note:** If you want to see this photo better, right-click and open it in a new tab.  

**FHD results: tabulated comparison between the ORIGINAL video, Kdenlive and Clipchamp**  

FHD (1920x1080)| ORIGINAL| Kdenlive| Clipchamp  
---|---|---  
Size MB| 25.2| 8.9| 7  
Video Bit rate kbps| 16900| **5861**| **4561**  
Audio Bit rate kbps| 256| **160**| **128**  

With this result, it seems good to me to leave the values a little lower than Kdenlive and Clipchamp, setting the Video to **4400 kbps **and using **128 kbps **for the audio and thus upload it to Facebook or YouTube  

**This value obtained is very useful for me** because I can use it to compress videos with VLC 3:

Convert and compress several (multiple) videos with VLC (Linux, Windows, MAC)

<https://facilitarelsoftwarelibre.blogspot.com/2018/07/convertir-comprimir-varios-videos-con.html>

**Last Note**: You can use the result of this research in your projects; also, if you want, you can use the values that Kdenlive uses just as it has them, or if you want you can use the values that Clipchamp uses just as it has them, or you can make small variations according to what you consider convenient.  
Just as, if you want, you can use the Bit rate **160** for the **audio**, I think this would be good if you are going to upload a video of a recording of a musical group or one that contains music and you want all the instruments to maintain the highest fidelity. As for me, what matters most to me is uploading them as fast as possible and therefore I must make the video as small as possible, so I will use **128** for the **audio** because my internet is very slow (I have done a speed test on the Vodafone service and it is very very [slow](https://www.vodafone.es/c/conocenos/test-velocidad-adsl/))  

**Summary HD and FHD: tabulated comparison between the ORIGINAL video, Kdenlive and Clipchamp**  
These are the results of the compressions made by Kdenlive and Clipchamp; you can use either of the two in your projects and make your own variations:  

HD (1280x720)| ORIGINAL| Kdenlive| Clipchamp  
---|---|---  
Size MB| 18.2| 6.1| 5.4  
Video Bit rate kbps| 11900| **3907**| **3374**  
Audio Bit rate kbps| 256| **160**| **128**  

FHD (1920x1080)| ORIGINAL| Kdenlive| Clipchamp  
---|---|---  
Size MB| 25.2| 8.9| 7  
Video Bit rate kbps| 16900| **5861**| **4561**  
Audio Bit rate kbps| 256| **160**| **128**  

**The following is the configuration that I will use in VLC 3.-** to compress videos and then upload them to Facebook or YouTube:  

HD (1280x720)| Wachín  
---|---  
Video Bit rate kbps| 3200  
Audio Bit rate kbps| 128  

|   
FHD (1920x1080)| Wachín  
Video Bit rate kbps| 4400  
Audio Bit rate kbps| 128  

**See the following entry to understand how to put these values in VLC**  

**Convert and compress several (multiple) videos with VLC 3, to reduce their size and upload quickly to social networks**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/07/convertir-comprimir-varios-videos-con.html>
