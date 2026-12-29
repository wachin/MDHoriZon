---
description: "Using lintian to check whether a deb package is properly built and spot the errors that need fixing."
tags:
  - lintian
  - deb
  - debian packages
  - packaging
alternate: ES/deb/20210201-lintian-para-revisar-un-deb/bien-construido
---
# lintian to know if a deb is properly built

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/02/lintian-para-reconocer-errores-en-deb.html

---

I have a deb package that I am building and to know if it is properly built I must enter it like this:

    lintian nombre_del_paquete.deb

example:  

![](images/image_001.webp)

then there I see that there are some errors that I must fix.  

**QUERY:**

**Debian Package Creation HowTo – Linux Hint**  
<https://linuxhint.com/debian-package-creation-howto/>  
