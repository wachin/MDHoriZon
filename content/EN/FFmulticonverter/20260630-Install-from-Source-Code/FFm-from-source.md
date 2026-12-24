---
description: "This tutorial is for anyone who wants to install it from source code, since that way it can be installed on a wider variety of Linux systems, but if you want…"
tags:
  - debian
  - ubuntu
  - mx-linux
  - linux
alternate: ES/FFmulticonverter/20260630-Instalar-desde-codigo-fuente/FFm-desde-src
---
# How to install FFmulticonverter from source code

![](images/Portada.webp)

This tutorial is for anyone who wants to install it from source code, since that way it can be installed on a wider variety of Linux systems, but if you want to install it from a deb package, see this [post](https://facilitarelsoftwarelibre.blogspot.com/2020/10/como-instalar-ffmulticonverter-18-en-mx.html).

FFmulticonverter lets you convert audio and video to many different formats, and images and documents as well, and you can do it with several files at once since you can load them into a list. The following is to get FFmulticonverter 1.8 working on Linux operating systems.

## Tested on:  

- MX Linux 21 32-bit (based on Debian 11 Bullseye)
- MX Linux 23 32-bit (based on Debian 12 Bookworm)

## Dependencies

You need to install the following:

```bash
sudo apt install python3-pip pyqt5-dev python3-setuptools \
        python3-scipy python3-numpy python3-mido python3-pytest \
        python3-pyaudio python3-pyfftw python3-dev python3-cpuset \
        ffmpeg imagemagick unoconv python3-pyqt5
```

## Packages in the distributions

The following is an analysis of the packages available in the Debian repositories so you know how many distributions you can compile it on:

### python3-pyqt5 on Debian  

[https://packages.debian.org/python3-pyqt5](https://packages.debian.org/python3-pyqt5)

![](https://blogger.googleusercontent.com/img/a/AVvXsEh1hYXPChKMrbvN6NnGEuFZkhSdn6_ttOkw5HAU_Zy8Uh-O65NpOzsfyW2HvZILuy_1SvoqWC7Pp0MThGvivRD-9KYio3T6X0rvCfFlrKy95WnFToUULL2f_85Px4Yr8HUzhgPHeIYjoyLxHAF4H6j3YrXWvJUr9vs1BLwXMFqT0zBbgDuXfo_2fJS8=s16000)

and they will work on all Linux operating systems based on them, for example MX Linux, antiX, Linux Mint Debian Edition, Kaly Linux, etc., etc.

### python3-pyqt5 on Ubuntu

[https://packages.ubuntu.com/python3-pyqt5](https://packages.ubuntu.com/python3-pyqt5)

![](https://blogger.googleusercontent.com/img/a/AVvXsEhltb-59bqyFGlRqkUj8IBAcwpXSFyXxA73TRcoU8UPIVdVk1-DeJVYoiQjt8GR7gXKcT63yjfWtChzodyvCVn-xxpz0c9WaJ87lfW_IU0TYjVanOf8ghqz6asvN1IosUPe9sms4FftFDSQrpoc8MjegefA5Jdl3GLKUy-X0_ws3b8RZ05N5bXHDz8T=s16000)


 We see that it is available for the most important ones, which are the LTS (Long Time Support):

Bionic 18.04  

Focal 20.04  

for all Ubuntu Linux systems based on them, and for the new ones.

and for the other two important packages:

**Note:** You can also check each of the other packages.

  

# Download the source code  

Enter the following in the terminal:

```bash
git clone https://github.com/coolshou/ffmulticonverter
```

doing this will leave it in your HOME. But you can put that command inside a folder for that purpose.

If you want to launch it without installing it, go into the bin folder inside the program folder:

```bash
cd ffmulticonverter/bin
```

and launch it with:

```bash
python3 ffmulticonverter
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEiIrhpCm9t7v8_zz1VRxr7VwvXMqqUex5OPt7mfST_wiyJdiG6uYsf5yjGSQNDBePG9NvlrMrGBTWZxqjlO5qyfQ5FOCRJNFsk0EIh1BewxIFBi1VFA4RkRJ7EZmOlJfxoCNbCxV8E8zuZkELsEuEogL-Gg-1ZSX3AD1dti5YN2rRF8nwqa-_0MfPjl=s16000)
  

To install it on the operating system enter the following in the terminal while inside the source code:

```bash
sudo python3 setup.py install
```

as I explain in the following image:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjrIz4CoOPR4wT3PMA-ZUC_H3PFiPprVBgTR_QXcoSg66x3XOJH-t-joDVb5S3vF-KmJcA8C9SyMjYyGW6deWodi5Wfhz-tPkEmkMMmZgHbN0o3YdS3JCG8lblOfoM3E5XQoDlWsiTUXNRZmXdUrowzyBY3kbQOVGaoYXjW3n8V_t-k-Lpg2LhpuQ15=s16000)
  
after it is installed it will be available among your applications


![](https://blogger.googleusercontent.com/img/a/AVvXsEh_CnqUoZ_fA1zcE4u0mU8pMyfHESY-qJWUITfR2J6O8-h82OWFw-cValWujthDTKyqPMVSAcmIdgH-bhG1JLeHjKAHXXKW-fI8PM--YTH4lL6cbTpnRBzPm04jQlFvx-63Q7icyNaiILi-0KdyW0yngoEjt2twhl6z_GdHOxJyX-UDILaHeCYmbQsh=s16000)

  
### About unoconv 

This dependency is used to convert documents using LibreOffice in FFmulticonverter in the Documents tab:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjZns0LSJqduPVzxCJZyvuxQUXC4Yr9DOdKsMy54Nrx-7h7mp9BPfx36rFCqbTsro52hSxGszlPEDBdz60cIKOkkKkEF2UKsHjKZucjttLCdsxs29_WJCDqZYA5DbRE39mbBpzxPzeYVlZGxfmJMyVfaqpwvvofbm0vLGJsOcllTFNtb0IYZeD9VL6n=s16000)
  
there you can see many available formats:

![](https://blogger.googleusercontent.com/img/a/AVvXsEi8ca378cqmx4XYnYIQGAkg0p1jgW7pkjhy1GKui6gsC___L4jJPXbGOh4-BYyNHj3i1rYI4-d79LQFn8VCpkLGeMX5olxsAg5VwgfkSC1S3sBuZ5gMv1mCbdwvDeOq7l7scAPMTjpRAdDknfEP2Gd803CnX1spbouiLOSWAuX57UrWHnTcSoFppOR8=s16000)

  
As you can see, the following conversions are available to: bib, csv, dif, doc, docx, html, ltx, odp, ods, odt, pdf, ppt, pptx, rtf, sdc, sdw, txt, xls, xlsx, xml  

### Install unoconv if you use LibreOffice from the libreoffice.org debs

If you install LibreOffice from the debs you can download from:

[https://es.libreoffice.org/descarga/libreoffice/](https://es.libreoffice.org/descarga/libreoffice/)

If you use one of those debs, if you had unoconv installed from the repositories you must uninstall it:

```bash
sudo apt remove unoconv
```

for this you must use another unoconv, the following one from the Ubuntu or Debian repositories themselves, but extracting the content and the executable so as not to use the deb, since that one requires the LibreOffice dependencies from the repositories (and that was the conflict)  

To install only the executable the best thing I have come up with is the following, enter everything at once in the terminal:  

```bash
wget -c http://archive.ubuntu.com/ubuntu/pool/universe/u/unoconv/unoconv\_0.7-2\_all.deb   
mkdir unoconv\_0.7-2\_all    
dpkg-deb -x unoconv\_0.7-2\_all.deb unoconv\_0.7-2\_all  
sudo cp unoconv\_0.7-2\_all/usr/bin/unoconv /usr/bin/
```
  
it will ask for your password since it will install the unoconv executable on your system  
  
**Manual installation of extracted unoconv**  
Also, if you do not trust what I am doing (my quick installation method from the terminal), if you wish you can do all that manually by downloading the deb from:
 

[http://archive.ubuntu.com/ubuntu/pool/universe/u/unoconv/](http://archive.ubuntu.com/ubuntu/pool/universe/u/unoconv/)

there look for the file, for example:

unoconv_0.7-2_all.deb)

extracting the content and then the data.tar.xz file with right click extract here and there look for the unoconv executable and in some file manager while running as root, for example with PCmanFM it would be: _sudo pcmanfm_ (you must have pcmanfm or another one installed) you must copy that file and paste it into /usr/bin/ (very carefully avoiding deleting system files).

**Note:** You can also go from the file manager into the source code folder and right click and [open terminal here](https://facilitarelsoftwarelibre.blogspot.com/2020/02/abrir-terminal-aqui-con-administradores.html).
 

God bless you
