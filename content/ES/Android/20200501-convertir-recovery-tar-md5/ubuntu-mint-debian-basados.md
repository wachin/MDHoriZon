---
description: "Comandos para convertir recovery.img a recovery.tar.md5 en Ubuntu, Linux Mint, Debian y derivados."
tags:
  - android
  - recovery
  - odin
  - tar.md5
  - ubuntu
alternate: EN/Android/20200501-convertir-recovery-tar-md5/convert-recovery-img-to-recovery-tar-md5
---
# Convertir recovery.img a recovery.tar.md5 en Ubuntu, Linux Mint, Debian y basados en

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/convertir-recoveryimg-recoverytarmd5-en.html

---

En el lugar donde está su imagen .img abra una terminal allí:  

![](images/image_001.webp)  

y allí ponga uno por uno los siguientes comandos ejecutandolos:  

    tar -H ustar -c recovery.img > recovery.tar
    md5sum -t recovery.tar >> recovery.tar
    mv recovery.tar recovery.tar.md5

así la primer linea:  

`[![](images/image_002.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhS0_wWR-z1UXchQOc8ftWRleegXyYozyuUhI-q5Ulb-jR8U4lIKfam4LP_BIyvcHlnieL8ITXXHLpOHisNt40WpSWrdaKhJ3Tzyh2Kvv6OGvlZv96J5KCl5UgentRtgMX2nsTlNEdgDY/s1600/20200514-225602.png)`  
`  
`   

por todas son tres, y al final se ve así:  

![](images/image_003.webp)  

el cual es el archivo que queremos  

`CONSULTA `  

`**Convert IMG to TAR (zip to tar.md5) - Odin Flashable Files**  
<https://www.droidthunder.com/convert-img-to-tar-md5/> `
