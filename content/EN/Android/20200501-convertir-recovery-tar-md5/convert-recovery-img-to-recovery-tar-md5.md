---
description: "Commands to convert recovery.img to recovery.tar.md5 on Ubuntu, Linux Mint, Debian and derivatives."
tags:
  - android
  - recovery
  - odin
  - tar.md5
  - ubuntu
alternate: ES/Android/20200501-convertir-recovery-tar-md5/ubuntu-mint-debian-basados
---
# Convert recovery.img to recovery.tar.md5 on Ubuntu, Linux Mint, Debian and derivatives

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/convertir-recoveryimg-recoverytarmd5-en.html

---

Open a terminal in the place where your .img image is:  

![](images/image_001.webp)  

and there, type the following commands one by one and execute them:  

    tar -H ustar -c recovery.img > recovery.tar
    md5sum -t recovery.tar >> recovery.tar
    mv recovery.tar recovery.tar.md5

so the first line looks like this:  

`[![](images/image_002.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhS0_wWR-z1UXchQOc8ftWRleegXyYozyuUhI-q5Ulb-jR8U4lIKfam4LP_BIyvcHlnieL8ITXXHLpOHisNt40WpSWrdaKhJ3Tzyh2Kvv6OGvlZv96J5KCl5UgentRtgMX2nsTlNEdgDY/s1600/20200514-225602.png)`  
`  
`   

in total there are three, and at the end it looks like this:  

![](images/image_003.webp)  

which is the file we want  

`QUERY `  

`**Convert IMG to TAR (zip to tar.md5) - Odin Flashable Files**  
<https://www.droidthunder.com/convert-img-to-tar-md5/> `
