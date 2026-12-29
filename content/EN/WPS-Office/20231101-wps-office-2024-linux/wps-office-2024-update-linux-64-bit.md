---
description: "Steps to install WPS Office version 11.1.0.xxxxx, 2024 update for 64-bit Linux, and version 11.1.0.8392 for 32- and 64-bit."
tags:
  - wps office
  - linux 64-bit
  - ibus
  - fonts
  - spell checking
alternate: ES/WPS-Office/20231101-wps-office-2024-linux/instalar-64-bits
---
# WPS Office version 11.1.0.xxxxx 2024 update for Linux 64-bit

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/wps-office-2019-version-11.1.0.11704-actualizacion-2023.html.html

---

# wps-office-all-mui-win-language

In 2023, the Chinese software company Kingsoft Office, developer of WPS Office, released an update with many improvements for Linux, available for 64-bit computers. These are the steps so you can install it (_Also, at the end are the steps for the latest version 11.1.0.8392 for 32 and 64 bit_). You can ask me any question by email: wachin.id@gmail.com.

## Tutorial in English

This tutorial is available in English here:

**How to Install WPS Office version 11.1.0.xxxxx on Linux Linux (64 bit)** [🔗 https://github.com/wachin/wps-office-all-mui-win-language   

* * *

## How to install WPS Office version 11.1.0.xxxxx on Linux (64-bit)

This is a tutorial for installing version 11.1.0.xxxxx on Linux, only on 64-bit systems.

### WPS Office 11.1.0.xxxxx tested on the following Linux distributions

Tested on:

**Abbreviations:**  
MX = MX Linux Deb = Debian Mint 21 = Linux Mint 21 Vanessa ✔ = Works correctly ❌ = Does not work

    WPS Version
    | Release
    | MX 23 (Deb 12)
    | MX 21 (Deb 11)
    | Mint 21
    | Ubuntu

    ---|---|---|---|---|---  

    11.1.0.10702
    | ?
    | ❌
    |   

    |   

    |   

    11.1.0.11704
    | ©2023
    | ✔
    |   

    | ✔
    |   

    11.1.0.11711
    | ©2023
    | ✔
    | ✔
    | ✔
    |   

    11.1.0.11723
    | ©2024
    | ✔
    |   

    |   

    |   

* * *

WPS Office 11.1.0.xxxxx includes four programs:

  * **Writer** (Word processor)
  * **Presentation** (Presentations)
  * **Spreadsheet** (Spreadsheets)
  * **PDF**

**Note**: Since version 11.1.0.11711, WPS Office has all the programs in the same window:

![](images/image_001.webp)

* * *

### The Chinese version of WPS Office has a language selection button

You must download the Chinese version 11.1.0.xxxxx, since it has the button to change the language enabled:

![](images/image_002.webp)

* * *

### Do not use WPS Office version 12.1.0.xxxxx

WPS Office Linux 12.1.0.xxxxx has problems with the language change button, since it is not available. Do not download it from:

[🔗 https://www.wps.cn/product/wpslinux](https://www.wps.cn/product/wpslinux)

As of January 2025, the language change button does not work in version 12.1:

  * **wps-office_12.1.0.17881_amd64.deb**
  * **wps-office_12.1.0.17900_amd64.deb**

Maybe they will fix it in the future.

**Note:** The program was available at [www.wps.cn](www.wps.cn), but it is no longer found there.

* * *

### Download from a mirror website

Some versions of WPS are available on the following mirror website, but I do not know when the link will stop working:

[🔗 https://mirrors.163.com/ubuntukylin/pool/partner/](https://mirrors.163.com/ubuntukylin/pool/partner/)

![](images/image_003.webp)

Also, if you want to use WPS Office Linux version 11.1.0.11704, which has each program separately, as shown in the following image:

![](images/image_004.webp)

Here is another screenshot:

![](images/image_005.webp)

You can download it here:

![](images/image_006.webp)

* * *

### Download from MEGA

The following link is a mirror I have uploaded to my **MEGA** account in case the other links fail. It contains several versions:

On **MEGA**  
🔗 <https://mega.nz/folder/m59AkL5B#v3UAMSsJLc56grdBuOdaSQ>

![](images/image_007.webp)  

* * *

### Download from Telegram

On **Telegram**:  
[🔗 ](https://t.me/c/1343202595/14)<https://t.me/c/1343202595/14>

* * *

### About the warning: “This type of file can harm your computer. Do you want to download the .deb file anyway?”

That message is a general warning that appears when downloading executable files, such as **.deb** files on Linux systems. **.deb** files contain installable packages and, if they come from untrusted sources, they could contain malicious software that could damage your system or compromise its security.

The warning **does not** necessarily mean that the file is dangerous, but rather that you should be careful and make sure it comes from a trusted source. It is important to verify the authenticity and origin of the file before installing it, especially if **you are not downloading it from your Linux distribution's official repositories**.

You can also scan it with **VirusTotal** to check its safety:

🔍 <https://virustotal.com>

* * *

### 1.) Install a .deb file with a right click

When you right-click the **.deb** file, an option to install it should appear in the file manager, for example on MX Linux 23 KDE:

![](images/image_008.webp)

On **MX Linux, Debian and Ubuntu**, etc., there must be some program that handles the installation of deb packages. If this option does not appear in your distribution, search the internet for how to install **.deb** files manually.   

* * *

### 2.) Install the ttf-wps-fonts fonts

These are symbol fonts required for **WPS Office**. They are used to display mathematical formulas. Since the official download is no longer available, I have uploaded the file to **GitHub**:

🔹 **For Debian-based Linux:** <https://github.com/wachin/ttf-wps-fonts/releases/download/1.0/ttf-wps-fonts_1.0_all.deb>

🔹 **For RPM-based Linux:** <https://github.com/wachin/ttf-wps-fonts/releases/download/1.0/ttf-wps-fonts-1.0_all.rpm>

🔹 **For other Linux distributions:** <https://github.com/wachin/ttf-wps-fonts/releases/download/1.0/ttf-wps-fonts_1.0.tar.gz>

After downloading the **.tar.gz** file, extract its contents by right-clicking on **“Extract Here”** and then copy the folder to:

📂 **~/.fonts**

If this folder does not exist, create it manually. To see it, press **Ctrl + H** to show hidden directories.

* * *

### 3.) Install Chinese fonts

For the Chinese version of **WPS Office** to work correctly, the following fonts are needed:

  * **batang.ttc**
  * **gulim.ttc**
  * **simfang.ttf**
  * **simhei.ttf**
  * **simkai.ttf**
  * **simsun.ttc**
  * **simsunb.ttf**

You can download them from the following link:

🔗 <https://github.com/wachin/wps-office-all-mui-win-language/releases/download/v11.1.0.11704/wps-office-cn-fonts.7z>

After downloading the **.7z** file, extract its contents by **right-clicking → “Extract Here”** and copy the folder to:

📂 **~/.fonts**

If this folder does not exist, create it manually. To see it, press **Ctrl + H** to show hidden directories.

* * *

### 4.) Install **ibus**

This package is needed to be able to type special characters, such as Spanish accents. To install it, use the following command in the terminal:

    sudo apt install ibus-clutter im-config ibus ibus-gtk ibus-gtk3

On some more modern Linux distributions, it may be necessary to install the following additional package:

    sudo apt install ibus-gtk4

📌 **After installation, restart your computer** for the changes to take effect.  
⚠️ **Note:** If you do not restart the system, **ibus** will not work correctly.

* * *

### 5.) Install MUI (Multilingual User Interface) and dicts (Spell-check dictionaries)

The **MUI (Multilingual User Interface)** allows changing the language of **WPS Office Linux 2019**.

**Download from GitHub:** [🔗 https://github.com/wachin/wps-office-all-mui-win-language/releases/download/v11.1.0.11704/mui.7z](https://github.com/wachin/wps-office-all-mui-win-language/releases/download/v11.1.0.11704/mui.7z)

After downloading the **.7z** file, extract it and copy it to the following location:

📂 **~/.local/share/Kingsoft/office6**

This folder is hidden. To show it, press **Ctrl + H** in your file manager.

⚠️ **Important:** The **Kingsoft/office6** folder will only appear after you have opened **WPS Office** for the first time. If you have just installed it and do not see the folder, **open and close the program** so that it is generated automatically.

📌 **Languages included in the MUI:**

    - Chinese (China)  
    - English (United States)  
    - English (United Kingdom)  
    - French  
    - French (Canada)  
    - German (Germany)  
    - Indonesian  
    - Japanese (Japan)  
    - Polish (Poland)  
    - Portuguese (Brazil)  
    - Portuguese (Portugal)  
    - Russian (Russian Federation)  
    - Spanish (Mexico)  
    - Spanish (Spain)  

**Install the spell-check dictionaries**

**Download from GitHub:**  
[🔗 https://github.com/wachin/wps-office-all-mui-win-language/releases/download/v11.1.0.11704/dicts.7z](https://github.com/wachin/wps-office-all-mui-win-language/releases/download/v11.1.0.11704/dicts.7z)

After downloading the **.7z** file, extract it and copy it to the following location:

📂 **~/.local/share/Kingsoft/office6**

⚠️ **Remember:** This folder is hidden and will only appear after opening **WPS Office** for the first time. If you do not see it, press **Ctrl + H** to show hidden files.

📌 **Languages included in the spell-check dictionaries:**

    af_ZA    Afrikaans (South Africa)  
    be_BY    Belarusian (Belarus)  
    bg_BG    Bulgarian (Bulgaria)  
    bn_BD    Bengali (Bangladesh)  
    bs_BA    Bosnian (Bosnia and Herzegovina)  
    ca_ES    Catalan (Catalonia)  
    cs_CZ    Czech (Czech Republic)  
    da_DK    Danish (Denmark)  
    de_DE    German (Germany)  
    el_GR    Greek (Greece)  
    en_AU    English (Australia)  
    en_GB    English (United Kingdom)  
    en_US    English (United States)  
    es_AR    Spanish (Argentina)  
    es_BO    Spanish (Bolivia)  
    es_CL    Spanish (Chile)  
    es_CO    Spanish (Colombia)  
    es_ES    Spanish (Spain)  
    es_MX    Spanish (Mexico)  
    es_PR    Spanish (Puerto Rico)  
    fr_FR    French (France)  
    gd_GB    Scottish Gaelic (Great Britain)  
    gl       Galician (Galicia)  
    gu_IN    Gujarati (India)  
    hi_IN    Hindi (India)  
    hr_HR    Croatian (Croatia)  
    hu_HU    Hungarian (Hungary)  
    id_ID    Indonesian  
    is       Icelandic  
    it_IT    Italian (Italy)  
    km_KH    Khmer (Cambodia)  
    lt_LT    Lithuanian (Lithuania)  
    ms_MY    Malay (Malaysia)  
    nb_NO    Norwegian (Norway)  
    ne_NP    Nepali (Nepal)  
    nl_NL    Dutch  
    pl_PL    Polish  
    pt_BR    Portuguese (Brazil)  
    pt_PT    Portuguese (Portugal)  
    qu_EC    Kichwa (Ecuador)  
    ro_RO    Romanian (Romania)  
    ru_RU    Russian (Russia)  
    sk_SK    Slovak (Slovakia)  
    sl_SI    Slovenian (Slovenia)  
    sq_AL    Albanian (Albania)  
    sr       Serbian  
    sv_SE    Swedish (Sweden)  
    sw_TZ    Swahili (Tanzania)  
    tr_TR    Turkish (Turkey)  
    uk_UA    Ukrainian (Ukraine)  
    vi_VN    Vietnamese (Vietnam)  

* * *

Checking the button to change the language of WPS Office:

  1. **Open WPS Office**  
  2. Click on **“New tab”**

![](images/image_009.webp)

  3. Create a new document (Presentation, Excel or Document)

![](images/image_010.webp)

  4. The first time you open the language selector, there will be only two options available:

![](images/image_011.webp)

### 6.) Install the language selector fix

The program contains a file with incomplete code located at:

📂 **/opt/kingsoft/wps-office/office6/mui/lang_list/lang_list_community.json**

To fix it, first make a backup of the original file with the following command in the terminal:

    sudo cp /opt/kingsoft/wps-office/office6/mui/lang_list/lang_list_community.json /opt/kingsoft/wps-office/office6/mui/lang_list/lang_list_community.json.backup

Then, replace it with the version I have fixed, with this command:

    wget -c https://github.com/wachin/wps-office-all-mui-win-language/releases/download/v11.1.0.11704/lang_list_community.json && sudo cp lang_list_community.json /opt/kingsoft/wps-office/office6/mui/lang_list/

📌 **What does this command do?**  
1. It downloads the fixed file to your **HOME** folder.  
2. Then it will ask you for **superuser** permissions to copy it to the correct location on the system.

If you want to check its content before installing it, copy the line up to just before **& &** and paste it into a terminal; the file will be downloaded and you can open it with a text editor to review it, then use the complete line.

For this fix to be visible it is necessary to **restart** WPS Office (open and close it), and then you will see the other available languages:

![](images/image_012.webp)

⚠️ **Note:** If you update WPS Office in the future, you will have to apply this fix again.

* * *

### 7.) Fix the WPS Office error when saving as PDF

On some Linux distributions that use libtiff6 instead of libtiff5, such as:

**MX Linux 23 (based on Debian 12)**  
[🔗 packages.debian.org/libtiff6](http://packages.debian.org/libtiff6)

**Ubuntu 24.04**  
[🔗 packages.ubuntu.com/libtiff6](http://packages.ubuntu.com/libtiff6)

WPS Office may fail when saving documents in **PDF** format. To solve it, follow these steps:

### 🔹 Step 1: Check if you have the `libtiff6` package installed

When you export a PDF, a small confirmation window should appear:

![](images/image_013.webp)  
`  
`

if the message is that it could not be exported, you must do the following:

Run the following command in the terminal:

    dpkg -l | grep libtiff6

If it **does not** appear in the list, install it with:

    sudo apt install libtiff6

### 🔹 Step 2: Create a symbolic link to simulate version `libtiff5`

Run the following command in the terminal:

    sudo ln -s /usr/lib/x86_64-linux-gnu/libtiff.so.6 /usr/lib/x86_64-linux-gnu/libtiff.so.5

📌 **Why is this step necessary?**  
WPS Office looks for version **libtiff5**, but in the most recent versions of Linux, only **libtiff6** is available. This command creates a **symbolic link** that makes the system “trick” WPS Office and allow it to use the available version.

### 🔹 Step 3: Restart WPS Office

After making these changes, **restart WPS Office** and try saving as PDF again.

* * *

### 8.) Origin of the dictionaries and MUI files

If you wonder where the **dictionaries** and **MUI** files come from, here is the explanation:

**Location of the files in PlayOnLinux:**  
[🔗 https://github.com/wachin/wps-office-all-mui-win-language/blob/master/src/PlayOnLinux’s%20virtual%20drives/Where%20is%20the%20files%20under%20PlayOnLinux.md](https://github.com/wachin/wps-office-all-mui-win-language/blob/master/src/PlayOnLinux's%20virtual%20drives/Where%20is%20the%20files%20under%20PlayOnLinux.md)

**Location of the files on Windows 8.1:**  
[🔗 https://github.com/wachin/wps-office-all-mui-win-language/blob/master/src/C_Windows8.1/Where%20is%20the%20files%20on%20Windows%208.1.md](https://github.com/wachin/wps-office-all-mui-win-language/blob/master/src/C_Windows8.1/Where%20is%20the%20files%20on%20Windows%208.1.md)

* * *

# How to install WPS Office 2019 Linux 11.1.0.8392 (32 and 64 bit)

This version may stop working on the most recent versions of Linux starting in **2024**, but it was tested and worked correctly on:

  * **MX Linux 17** (based on Debian 9 Stretch)
  * **MX Linux 19** (based on Debian 10 Buster)
  * **MX Linux 21** (based on Debian 11 Bullseye)

**Note:** MX Linux is based on Debian.

To learn about Debian's life cycles, check the following page:  
🔗 <https://www.debian.org/releases/>

**WPS Office 2019 Linux 11.1.0.8392 (64-bit) works well on:**  
- **Ubuntu 18.04** - **Ubuntu 20.04**
* * *

### Download WPS Office 2019 from MEGA

🔗 **WPS Office 64 and 32 bit + ttf-wps-fonts** <https://mega.nz/folder/WhdGUCbD#AScUhE8HB_GI457CW2n3FQ>

* * *

### Download WPS Office 2019 from Telegram

🔗 **64-bit version** 📥 <https://t.me/PFSLEE/17>

🔗 **32-bit version** 📥 <https://t.me/PFSLEE/16>

🔗 **ttf-wps-fonts** 📥 <https://t.me/PFSLEE/18>

📌 **Note:** You must extract the contents with **right-click → “Extract Here”**.

### Install deb

Now install the deb according to your architecture and ttf-wps-fonts

* * *

### Follow only the following steps to install WPS Office 2019 (11.1.0.8392)

If you want to install **WPS Office 11.1.0.8392** (32 or 64 bit) on Linux, follow these steps:

📌 **Compatible with:**  
- **MX Linux 19 and 21** - **Debian 10 and 11** - **Ubuntu 20.04**

⚠️ **This version may not work on newer Linux distributions.**

To complete the installation, follow only the following of the steps mentioned above:

4. Install Chinese fonts 
5. Install MUI (Multilingual User Interface) and dictionaries
6. Install the language selector fix 

* * *

**God bless you!**

* * *

### References

🔹 **ibus configuration on Debian** <https://wiki.debian.org/I18n/ibus>

🔹 **Error converting documents to PDF in WPS Office (Ubuntu)** <https://www.reddit.com/r/Ubuntu/comments/17ehukn/wps_converting_to_pdf_error/>

* * *
