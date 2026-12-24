---
description: "I was installing Qt Creator and this message appeared:"
tags:
  - debian
  - ubuntu
  - mx-linux
  - linux
alternate: ES/Qt-Creator/20250116-Como-instalar-Qt-Creator-9-en-Debian-12-de-64-y-32-bit/Instalar-Qt-Creator-Linux
---
# How to install Qt Creator 9 on Debian 12 64 and 32 bit

![](images/Portada.webp)

I was installing Qt Creator and this message appeared:

Can't add kits and can't choose Qt version in Qt Creator

Here are some keywords to search on Google:

There is no GCC as a compiler and is compatible with your version of Qt for Qt Creator

After investigating, I found that this problem occurs because important dependencies are missing, such as the compiler, Qt tools and other necessary libraries.

Below are the steps to fix it.

## Update and install updates

```bash
sudo apt-get update && sudo apt upgrade
```

**Note:** This installation is to install Qt Creator from the Debian 12 packages, not from [Qt](https://www.qt.io/offline-installers).

---

# **Install Qt Creator and Qt**

The following are the steps to install Qt Creator on Debian 12 32 or 64 bit

## 1. Install the dependencies

Open a terminal and run the following command:

```bash
sudo apt-get install cmake build-essential libqt5x11extras5-dev qt5-qmake \
      dh-make qtbase5-dev-tools extra-cmake-modules qtdeclarative5-dev-tools \
      qtdeclarative5-dev qtcreator qttools5-dev qttools5-dev-tools \
      libqt5svg5-dev clang xterm cmake-extras qmlscene-qt6 qmlscene \
      qml qmake6 qt6-base-dev libdbusmenu-qt5-dev gdb qtcreator-doc
```

This command installs:

* Qt Creator (IDE)
* Qt libraries (Qt5 and Qt6)
* Compiler (GCC)
* Build tools (cmake, qmake)
* Debugger (`gdb`) for debugging

### Additional dependencies (optional)

In the following guide they also recommend installing:

[https://web.stanford.edu/dept/cs_edu/resources/qt/install-linux](https://web.stanford.edu/dept/cs_edu/resources/qt/install-linux)

```bash
sudo apt-get -y install openssl libssl-dev libxkbcommon-x11-dev \
      libgl1-mesa-dev libqt5x11extras5 '^libxcb.*-dev' libx11-xcb-dev \
      libglu1-mesa-dev libxrender-dev libxi-dev libxkbcommon-dev
```

**Note:** Possibly obsolete package no longer needed: `libssl1.0`

👉 In practice, Qt Creator works without these additional dependencies, but they can be useful in some specific cases.

✔ This will install everything needed to develop applications in Qt.

## 2. **Open Qt Creator**

* Once installed, open Qt Creator from the applications menu or by running `qtcreator` in the terminal or from your applications:

## 3. **Create a new project**

* In Qt Creator, click **"File"** (Archivo) > **"New Project"** (Nuevo  proyecto).

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDt1zPdmGzUJfVwKwzAcIa9vKZu28tQbryNOrK6GYYyZtTvxHzaXfIGDnQSDZgRRGN4eUJrXnx90HyhRACEyz4i33jhpFWNBC9b1SGaccGfl12sj-3ftpg-tEUp9d6m2Z7pYOdLZxuV_4UUwxgJfb5esA0DHYrucyDNbK_oxio56lwWRmIATb5Km_9_aY/s874/00%20New%20project.png)

* In Projects, by default it will be in **"Application (Qt)"** and from the window that appears, select **"Qt Widgets Application"** if you want to create a desktop application with a graphical interface. (You can also select other project types such as **"Qt Console Application"** or **"Qt Quick Application"** according to your needs.)
* Now click the **"Choose...** button

## 4. **Configure the project**

Now you must fill in:

* Type a name for your project (without spaces) in **"Name:"**
* Choose the location where you want to save the project in **"Create in:"**, click the **"Browse..."** button and look for a place for your Qt projects

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhTl1-ay27_1n7pI5upRbzVADIna6DX4UO9QtJb0i0Pa2uxbjev7XwEJlqjwyrneCAKu0ejvIllBvC5zeymC-LFdXR8G3K1XymkD-hhQhYXl0I5BHQY7dIMYH-UOqvJaKobWSZR7yETDMmyTWpGEK2BzneFag6FEYaLkXzJKh_6pI-jIm2_vSgFu-XMVn4/s799/01%20Projects%20location%20-ok.png)

* If you want, you can select by checking **"Use as default project location"** so the program understands that your projects will be there
* Click **"Next"** (Siguiente).

## 5. **Configure the development kit**

* In **"Build System"** change the default option (CMake) to **qmake**

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCdCcyQTX2O_sBIctEjrSIoBfde9_aFUSoLyPuIMkFeW5Lbt098AWCO9cN0T5hFx4rPsRmbkGoEj5JmTH4lI1nvpxaokJ1eqV3rA6pfTdu4BwgzTqr5hMddp_OAuPdy3B4ijjXoxjv_iGYcq5LN2RWtchXJwfc6C8H4GJHzA5P3tm5_GwpFZJ1nnJCF4M/s16000-rw/02%20Build%20system.png)

because if you do not do this on Debian 12, the .pro file is not created afterward

## 6. **Class Information (Información de la clase)**

In this window Qt Creator automatically defines the basic structure of your application. Here the main window files are created.

Below each option is explained:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiZIg3BPSnsAPahK8kkoIxXfF3amH6nGypEW01byImrG7OrADd_oHdZLZP4etNrVn4ee5ox74ZLHBgv-b8iD8Ij6Vnt63LeyBncdd45f8iot_d4DhpBoyxzZkTz7xl2c5IMpq-oj25h9J-xdyTpyWjSA_Q1s3Z-qsWBvBFxVmJZmY3yvgW2b0_CD1BlEZo/s799/03%20Class%20Information.png)

* **Class name:**
  It is the name of the main class of your application.
  👉 By default it is `MainWindow`, and you can leave it like that if you are starting out.
  👉 If you want a custom name, you can change it (example: `MiVentana`), but avoid spaces.

* **Base class:**
  Defines what type your main window will be.
  👉 `QMainWindow` is the most common option for applications with a menu, bars and a complete structure.
  👉 It is not necessary to change it if you are starting out.

* **Header file:**
  It is the `.h` file where the class is declared.
  👉 Example: `mainwindow.h`
  👉 Normally you do not need to change it.

* **Source file:**
  It is the `.cpp` file where the class is implemented.
  👉 Example: `mainwindow.cpp`
  👉 It is not necessary to modify it either.

* **Generate form:**
  This option generates the graphical interface automatically.
  ✅ ALWAYS leave it checked if you want to work with a visual interface (recommended).
  ❌ If you uncheck it, you will have to create the entire interface through code.

* **Form file:**
  It is the `.ui` file that contains the graphical design.
  👉 Example: `mainwindow.ui`
  👉 This file is edited visually (by dragging buttons, texts, etc).

---

### ✅ Recommendation

To start, **do not change anything in this window** and simply click on:

👉 **Next (Siguiente)**

---

Here is the block ready to add to your `Instalar Qt Creator v2.md` file, right below the **"04 Translation File.png"** image:

---

## 7. **Translation File (Archivo de traducción)**


![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjkaMWiTbsooYxF8Calp77-a_0gUZ5-QT4aBSiDHy3Fz9nyZKVdYfLfhHKfSrzNXV9RRwH26tmLGkwT9j5jtmcH0g1PBYPmmiyMfpo5jG-UMMRLc4dqMVNwEJL5N3W8qfaYtMabFPR8Y6C1CFmaCsgPRTf_0FIyIevTAdr8hzmZY0PQw64y0j4ivKy47Ps/s798/04%20Translation%20File.png)

In this window Qt Creator gives you the option to prepare your application for multiple languages using **Qt Linguist**.

This is useful if you want your program to be available in several languages (for example: Spanish, English, etc).

### Explanation of the options:

* **Language:**
  Lets you select the language into which you want to translate your application.
  👉 Example: Spanish (es), English (en), etc.

* **Translation file:**
  Here a file with the `.ts` extension will be generated automatically.
  👉 Example: `MiPrograma_es.ts`
  👉 This file is used to translate the texts of the application.

### Should I configure this now?

* If you are starting out or only want to try Qt:
  👉 Leave it at **`<none>`** (as it is by default)
* If you want to create an application in several languages:
  👉 Select a language and Qt will generate the translation file automatically

### ✅ Recommendation

For this tutorial:

👉 **Do not change anything** and click **Next (Siguiente)**
💡 Later you can add translations without problem; it is not mandatory to do it in this step.


---

## 8. **Kits (Build environment configuration)**

In this section Qt Creator defines the environment that will be used to compile and run your application; if you click Details it will look like this:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5euiNzF12kJA4qAedr6m3VP6HjF3E2RmN5KBNubyt2TkkMH0qkFJcpTdSylvURdMytC13RaGWQt9hBJ98ZdVNJRhw8hJPsp0Iw9f0O8Gychxg-WiATRZJ8l3fJejE8ONp4U0Dzn4XNV-Vzrthz6qj67toyDPOpjsHQSwRR2MVhD6EMDsn_P04t3dAODQ/s1029/05%20Kit%20Selection.png)

In the window:

* **Desktop:**
  Represents the development environment for desktop applications on your computer.

* Inside Desktop three configurations appear:

  * **Debug:**
    Used for testing during development.

  * **Release:**
    Generates an optimized version of the program for final use.

  * **Profile:**
    Lets you analyze the application's performance.

👉 All these options can be left checked by default.

👉 Each one has a build path, where Qt Creator will save the generated files.

### Kit Selection

If you click "Manage" it will look like this:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiAvkvcJ5wXzRmhyphenhyphenw1AaVg9zTHTyusufIV_2kjyXK5-Lg36QvZSbkzHM-dzaxvjq_RNvbIEXFaXmzCCoXdzawKqA_JrFl6mFNls8elK28Cig77rwwWAkynOJclkDDsLz7YWTAEzpaNa3jyssV5HC6UJTWqQo5Q9joaluT2p_u4teUTy8gj5swFq2nwTeJ8/s909/06%20Kits%20-%20Manual%20-%20Desktop.png)


### ⚙️ Internal Kit configuration

When you click **Manage...**, the detailed Kit configuration opens:

* **Device type:**
  Type of device where the application will run (in this case, Desktop).

* **Device / Build device:**
  Indicates that the program will run on your local computer.

* **Compiler (C and C++):**
  Here the compiler that will be used is shown (usually GCC).

* **Qt version:**
  Qt version detected automatically on the system.

* **CMake Tool:**
  Tool used to compile CMake-based projects.

👉 These configurations are normally detected automatically and **it is not necessary to modify them**.

### ✅ Recommendation

For this step of the tutorial:

👉 Leave all options as they are
👉 Click **Next (Siguiente)**
💡 This section is key because it ensures that Qt Creator has everything ready to correctly compile your application.

---

Here is the block ready to add to your `Instalar Qt Creator v2.md` file, corresponding to the **"07 Project Management.png"** image:

---

## 9. **Summary / Project Management (Resumen del proyecto)**

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjmZUq9l1vtQNwsUYzTWMvefOuNM49ouV4KrPoiNyrwCacdMVkgBmxiwWTVHNgrKl4blUa1jvgu4rXInCdlHfyt86pxgf6Xg3g5EYH_WXzbYwSFxyrVCVaxkB4Y9Z-wo2W_NQRCepjs2pAa6vgB2IMBPXbzHFr8tY-VtWVy3L3rAeiP-d5pCptZUzIOB8U/s986/07%20Project%20Management.png)

In this last window Qt Creator shows a summary of everything that will be created for your project.

### Top options

* **Add as a subproject to project:**
  Lets you add this project as a subproject inside another one.
  👉 For this tutorial leave it at **`<None>`**

* **Add to version control:**
  Lets you add the project to a version control system such as Git.
  👉 You can leave it at **`<None>`** if you are starting out
  👉 Later you can use Git without problem by opening the terminal from the folder and using the git commands for that purpose.

### Files that will be created

At the bottom you will see something like:

```
Files to be added in:
/home/wachin/Dev2/Qt-Creator/Prueba-de-programa-Qt:

Prueba-de-programa-Qt.pro
main.cpp
mainwindow.cpp
mainwindow.h
mainwindow.ui
```

These are the main files of your application:

* **.pro** → Project configuration file
* **main.cpp** → Program entry point
* **mainwindow.cpp / .h** → Main window logic
* **mainwindow.ui** → Graphical interface design

### ✅ Finish

If everything is correct:

👉 Click **Finish (Finalizar)**
💡 After this, Qt Creator will automatically open your project and you can start programming.

## Final result

With this you now have:

✔ Qt Creator installed correctly
✔ Project created from scratch
✔ Environment ready to develop Qt applications

![](https://blogger.googleusercontent.com/img/a/AVvXsEiq4yt9zbAJMFZgc4N8zEa5rj1mwinVsqVQZ_oHj4pE8R3iDjNDTNV0crEXL1e-tz6RduawRqYU8-lXZjVS0PyUwF_EA9neTtVwA6qY6A4eN0mM3xjJ3Cxtyg0owYfOAY8s02gOucJ4VvF7AGd-m7hHB4MJ2_CfLnSuHZfcO_MR_npskVti8HPbaabpPmQ/s906/08%20Proyecto%20creado.png)

---

## 10. **Project created correctly**

After clicking **Finish**, Qt Creator will automatically open your new project.

### What are you seeing?

* In the left panel (**Projects**):

  * **Headers:** `.h` files (class definitions)
  * **Sources:** `.cpp` files (source code)
  * **Forms:** `.ui` files (graphical interface)

👉 Here you can easily navigate through all the files of your project.

### Main file: `main.cpp`

In the center of the screen you will see the `main.cpp` file, which contains the entry point of your application:

```cpp
#include "mainwindow.h"
#include <QApplication>

int main(int argc, char *argv[])
{
    QApplication a(argc, argv);
    MainWindow w;
    w.show();
    return a.exec();
}
```

### What does this code do?

* `QApplication` → Initializes the Qt application
* `MainWindow w;` → Creates the main window
* `w.show();` → Shows the window on screen
* `a.exec();` → Runs the main loop of the program

### ▶️ Run the program

To test your application:

* Click the **▶ (Run)** button in the lower left
  **or**
* Press: `Ctrl + R`

👉 If everything is correct, an empty window will open:
Your first Qt application!

### 💡 Note

A message may appear at the bottom offering a tour of the interface (*UI Tour*).
👉 You can close it without problem or explore it if you want to know the environment better.

---

### 3. **Modify `mainwindow.h` and `mainwindow.cpp`:**

* Open `mainwindow.h` and `mainwindow.cpp` to edit the main window class.

* If you need to add additional widgets or customize the main window, you can do it here. The `MainWindow` class should inherit from `QMainWindow`, and typically it will look like this in the `mainwindow.h` file:

```cpp
#ifndef MAINWINDOW_H
#define MAINWINDOW_H

#include <QMainWindow>

QT_BEGIN_NAMESPACE
namespace Ui { class MainWindow; }
QT_END_NAMESPACE

class MainWindow : public QMainWindow
{
    Q_OBJECT

public:
    MainWindow(QWidget *parent = nullptr);
    ~MainWindow();

private:
    Ui::MainWindow *ui;
};
#endif // MAINWINDOW_H
```

* In `mainwindow.cpp`, the interface is built and configured:

```cpp
#include "mainwindow.h"
#include "ui_mainwindow.h"

MainWindow::MainWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::MainWindow)
{
    ui->setupUi(this);
}

MainWindow::~MainWindow()
{
    delete ui;
}
```



### 4. **Graphical Interface Design (`mainwindow.ui`):**

* In `Forms` double-click `mainwindow.ui` and the graphical design editor of Qt Creator will open. Here you can drag and drop widgets to design the visual interface of your application.

* To compile the project, click the **"Build"** (Construir) button or press `Ctrl + B`.

* To run the project, click **"Run"** (Ejecutar) or press Ctrl + R.

## 9. **Modify and add code**

* You can start modifying the main file (main.cpp) and the main window (mainwindow.ui and mainwindow.cpp) to develop your application.

## 10. Open an example application written in Qt

* Close Qt Creator and reopen it
* Clone the following repository in some directory (you must have git installed):

```bash
git clone https://github.com/Anchakor/MRichTextEditor
```

* In Qt Creator click **"File"** > **"Open File or Project..."** and look for the file:

**MRichTextEditor.pro**

* On the right of the window click **"Configure Project"** and on the upper left in **"Projects"** in **"MRichTextEditor (Master)"** find the file: **MRichTextEditor.pro**, double-click it to open it, and then click on:

* **"Build"** > **"Build Project MRichTextEditor"** and in the bottom right corner is the compilation information; when it turns green it is done and click on:

* **"Build"** > **"Run"**

and the program will open.

### Qt program projects on GitHub

You can search on [www.github.com](https://www.github.com) for the words:

Text Editor Qt

there I found another project that also opens:

[https://github.com/pr-ravi/TextEditor-Qt](https://github.com/pr-ravi/TextEditor-Qt)

---

## Queries:

**How to install qt version?(for Linux)**  
[https://forum.qt.io/topic/116658/how-to-install-qt-version-for-linux](https://forum.qt.io/topic/116658/how-to-install-qt-version-for-linux)  

**Install ksnip 1.9.0 on Linux from source code 32 and 64 bits (cmake prefix to /usr**  
[https://facilitarelsoftwarelibre.blogspot.com/2021/03/compilar-ksnip-desde-codigo-fuente-en-linux.html](https://facilitarelsoftwarelibre.blogspot.com/2021/03/compilar-ksnip-desde-codigo-fuente-en-linux.html)  

**"No QML utility installed" not letting me use Qt6**  
[https://forum.qt.io/topic/145219/no-qml-utility-installed-not-letting-me-use-qt6/9](https://forum.qt.io/topic/145219/no-qml-utility-installed-not-letting-me-use-qt6/9)  
sudo apt install qml-qt6  

**qtcreator: no qml utility**  
[https://groups.google.com/g/linux.debian.user/c/T9yImA-5abY](https://groups.google.com/g/linux.debian.user/c/T9yImA-5abY)
But if i execute on cmdline  
qml -v  
the output is  
Qml Runtime 5.15.8  
"which qml" says /usr/bin/qml  
This packages are installed:  
sudo apt install qtcreator qml build-essential qtbase5-dev qt5-qmake cmake  

**Getting Started With Qt and Qt Creator on Linux**  
By Jeff Tranter Wednesday, October 12, 2016  
[https://www.ics.com/blog/getting-started-qt-and-qt-creator-linux](https://www.ics.com/blog/getting-started-qt-and-qt-creator-linux)  
sudo apt-get install build-essential libgl1-mesa-dev  

**clazy**  
[https://github.com/KDE/clazy](https://github.com/KDE/clazy)  
Ubuntu: sudo apt install g++ cmake clang llvm-dev git-core libclang-dev  

**Ubuntu 22.04 with Qt6 - qmake: could not find a Qt installation of ''**  
[https://askubuntu.com/questions/1460242/ubuntu-22-04-with-qt6-qmake-could-not-find-a-qt-installation-of](https://askubuntu.com/questions/1460242/ubuntu-22-04-with-qt6-qmake-could-not-find-a-qt-installation-of)  

**How to Compile Qt from Source Code on Linux**  
By Jeff Tranter Wednesday, January 4, 2017  
[https://www.ics.com/blog/how-compile-qt-source-code-linux](https://www.ics.com/blog/how-compile-qt-source-code-linux)  

[https://vitux.com/compiling-your-first-qt-program-in-ubuntu/](https://vitux.com/compiling-your-first-qt-program-in-ubuntu/)  
sudo apt-get install qt5-doc qtbase5-examples qtbase5-doc-html  

**Installing dmidiplayer 1.7.0 on MX Linux 21 32 or 64 bits from source code**  
[https://facilitarelsoftwarelibre.blogspot.com/2022/10/instalando-dmidiplayer-1.7-en-mx-linux-21-desde-src.html](https://facilitarelsoftwarelibre.blogspot.com/2022/10/instalando-dmidiplayer-1.7-en-mx-linux-21-desde-src.html)  

---

# 11. Create an app with PySide6 or PyQt6 in Qt Creator

Qt Creator is designed mainly for C++, but it also lets you work with Python using **PySide6** or **PyQt6**.

In this section we will create a simple *Hello World* application

## PySide6 & PyQt6 (IMPORTANT)

Before starting, you should know:

* **PySide6** → Official from Qt (recommended by Qt)
* **PyQt6** → Very popular and widely used

👉 Both work almost the same
👉 The code is practically the same

**Note:** If you have a program in PyQt6, you can keep using it without problem, but it is necessary to install PySide6 in Qt Creator:

---

## STEP 1: Create Python project

### 1.1 Appliction Qt for Python

Go to:

👉 **File → New Project**

Select:

**Appliction (Qt for Python) →  Empty Application**

![](https://blogger.googleusercontent.com/img/a/AVvXsEiiB-k_1tWLbWX18dsYvq0E800Yls5ocOijqQ6sHAjAe8n9iq2ttdOIzXUXe4cwhVBoXgg_H03nApPPDE4p1UnBqruIe6Z_DkYzB9jrbML5WIetuKSf_3z6aMP0PV10_9kz8zG76FReJmXufJ7DBz-Sxy-vUdlxxwH2G5fdobE4IGobj8wBAQ8Jvi0dGFY/s923/01%20Appliction%20(Qt%20for%20Python)%20-%20Empty%20Application.png)


**What does "Empty Application" mean?**.- This option creates:

✔ A basic Python project
✔ With the minimal structure of a Qt application
✔ Includes a `main.py` file ready to start

Once selected:

👉 Click the **"Choose…"** button

**Recommendation.-** To start with PyQt6 or PySide6, this is the best option because:

* It is simple
* It does not add unnecessary code
* It lets you build the application from scratch

**Tip.-** Later you can try other options such as:

* **Window UI** → to work with more advanced graphical interfaces
* **Qt Quick Application** → for modern interfaces (QML)

### 1.2. Choose location and name

![](https://blogger.googleusercontent.com/img/a/AVvXsEgY_8JoQUbNc1BgTsW5t_s2MnkKYFBuyqF0y9U2n1x1wCCzk5iThMKnYVxr0kF5SBQ3p8JuxhLXmT9D5EhkraBKnNXJ9W5xc7YnIuoB-9aabe4Rlejx-x0LrjBhjmPn_1_o_srj-CVM48iPM1_plI8kna34IkW4M_WqFpVvX-GqQPXEsHrr-Qr_opMYQyA/s802/02%20Qt%20Creator%20-%20Project%20location.png)


**Project Location =** Configure project location

In this window you must define the name and the location where your Python project will be saved.

Important fields **Name:** here you type the name of your project.

  👉 Example: `My-proyecto-pyqt6`
  👉 Avoid spaces to avoid problems in paths or code.

* **Create in:**
  Defines the folder where the project will be saved.
  👉 You can type the path manually or use the **Browse...** button to choose it.

* **Use as default project location:**
  If you check this option, Qt Creator will use this folder as the default location for future projects.

👉 It is useful if you want to keep all your projects organized in one place.

After configuring this data:

👉 Click **Next (Siguiente)**

**Recommendation:** It is recommended to use a dedicated folder for development, for example:

```text
~/Dev
~/Proyectos
~/Qt-Creator
```

This makes it easier to organize your projects in the long term.

**Tip for your projects: **Use clear names such as:

```text
mi-app-pyqt6
editor-texto-qt
visor-imagenes
```

will help you quickly identify your projects in the future.

### 1.3 Finish the wizard

![](https://blogger.googleusercontent.com/img/a/AVvXsEjGyd2Qrl4MuLYiPC9A7yUp5LpkIaG3Og4K6gkmKbscTYNQBMSerltNfFu2PhyKLsR7nj5_ukwDgtCmw3Nsl115IGJdFfS46wvi10lFtjtgHkFMww79JUNPz93MhtHUKfFfOg5fk6qko9rrdgUdwGVwyvdiS4t6VQo9m8vbdnbG32ADkPXS3RbEjQQe76M/s796/03%20Define%20Project%20Details.png)

**Define Project Details =** Define project details (Python Qt)

In this window Qt Creator asks you to select the Qt for Python version that the project will use.

**Available option:**  **PySide version:**

  👉 Here the option appears selected by default:

```text
PySide6
```
👉 Qt Creator will create the project using **PySide6**, which is the official Qt version for Python.

**Important (very useful for the reader)**.- Although PySide6 is selected here:

👉 **This is not mandatory**

✔ You can use PySide6
✔ Or you can use **PyQt6**

**What to do in this step?**.- Leave the option on **PySide6** (there is no problem)

Then click **Next (Siguiente)**

**Important note**.- Qt Creator generates the project using PySide6 by default, but:

👉 Later you can modify the code to use PyQt6 without problem.

Example:

```
# PySide6
from PySide6.QtWidgets import QApplication
```

```
# PyQt6
from PyQt6.QtWidgets import QApplication
```

although even if you paste code made in PyQt6 it will still pick it up

**Tip:** PySide6 and PyQt6 are very similar, so switching from one to the other normally only requires modifying the imports.

### 1.4 Project Management.-

![](https://blogger.googleusercontent.com/img/a/AVvXsEiObwlx9ZKqMzBJ21eqEKc5pKnN8SZP-9pXcJvG8qmslWoIfNn32LTfm8ek-Af5T6ZHvVJOfaaFmffebz3QmKDENTY8mNTP5YS3RJdFSdZJGC2xk-tVkRJLyUCJbnnrb98qxu7ZIgiOnFdsGyxg4499TNfFZ-iPmp9G7spwkKmT5db_0fOOSForah2vin8/s795/04%20Project%20Management.png)

### 1.5 . Finish project creation (Project Management) and Close Qt Creator

We have to close it because next we are going to create the Python virtual environment and if it is open it will not recognize it)

**About the available options**

* **Add as a subproject to project:**
  Lets you add this project inside another larger project, but since we are not creating this project inside another one it is set to **`<None>`**

* **Add to version control:**
  Lets you integrate the project with systems such as Git.
  👉 You can leave it at **`<None>`** if you are starting out
  👉 Later you can use Git without problem by opening the terminal from the folder and using the git commands for that purpose.

**Files that will be created.-** At the bottom you will see something like:

```
Files to be added in:
/home/wachin/Dev2/Qt-Creator/My-proyecto-pyqt6:

My-proyecto-pyqt6.pyproject
main.py
```

**What do these files mean?**

* **.pyproject** → Project configuration file in Qt Creator; it is what you must open later when you close Qt Creator for the project to open.
* **main.py** → Main file where your application begins

**Finish.-** If everything is correct 👉 Click **Finish (Finalizar)** and **Close Qt Creator**

---

## STEP 2: Install the venv environment so Qt Creator can use PySide6 or PyQt6

If this is not done, when creating a Python project in Qt Creator, a message will appear indicating that **PySide6** needs to be installed. If you try to install it directly, it will fail on Debian 12 / MX Linux 23 due to system protection (**PEP 668**), since it would give the following error:

```
tuusuario@tumaquina: ~/la/ruta/de/tu/proyecto
$ pip install PyQt6
error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.

    If you wish to install a non-Debian-packaged Python package,
    create a virtual environment using python3 -m venv path/to/venv.
    Then use path/to/venv/bin/python and path/to/venv/bin/pip. Make
    sure you have python3-full installed.

    If you wish to install a non-Debian packaged Python application,
    it may be easiest to use pipx install xyz, which will manage a
    virtual environment for you. Make sure you have pipx installed.

    See /usr/share/doc/python3.11/README.venv for more information.

note: If you believe this is a mistake, please contact your Python installation or OS distribution provider. You can override this, at the risk of breaking your Python installation or OS, by passing --break-system-packages.
hint: See PEP 668 for the detailed specification.
```

👉 **SOLUTION** **Manually create a virtual environment (venv)** inside the project

### Create virtual environment

On Debian 12 and MX Linux 23, support for virtual environments does not come installed by default.

**✅ Solution**

Install the necessary package:

```bash
sudo apt install python3-venv python3 python3-pip
```

**Note:** These commands are only to be used once, since they are repository packages and those are only installed once (unless you uninstall them)

Open a terminal in the Python/Qt Creator project folder:

```bash
cd /ruta/del/proyecto-python
```

**Note 1:**  Be careful not to make a mistake and open the terminal in a folder that is not your Python/Qt Creator project folder.

**Note 2:** This may also work on Windows; there you would have to use PowerShell and look for the specific commands for Windows.

Example in my project folder, in Thunar I right-click and open with the console or terminal:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgzwx67shaFwsoJ-xnj2qiT_DP9cYFCYPHTUy8OysaC8vuyNmt4xtedllS2XQiFmXLpq7fOSKvfpUFvumJ8D6OpImwDNn4v6odGq-oJO3EyEFH6cfRCLbn8jI-03tR1Zxx_2ArSPiXMhAeW7Ly9ogaJNS3ye0bBjdtzZFj5Ic34KBxovPt3Di7UX12foj4/s600/06%20abrir%20una%20terminal%20en%20el%20proyecto%20python.png)

and put:

```bash
python3 -m venv venv
```

and then activate the environment with:

```bash
source venv/bin/activate
```

and you will see something similar to this:

```bash
(venv) tuusuario@tumaquina:...
```

in my case I will share how I put the commands in the terminal in the right place (for me):

![](https://blogger.googleusercontent.com/img/a/AVvXsEj0soGWD7DLM7176q6WMAgVn6Vp_DvzhrEi9emO9UOPyJYFCVjwCfjhvVFHEMQmagLqkX47FJbXC0cyfk-DayspIwZr1i-YTsSxbeiQchYJIVwcXNTlE3cuk5AfLb6T9NC6CKs8Ri_z7iC0-2hYNfLSvBvfIOkGzguUXHearjiauupsgCI5_omCqrjvMUk/s815/06.2%20crear%20el%20entorno%20virtual.png)

leave that terminal instance open, **do not close it**:

---

## STEP 3: Open the Python project in Qt Creator again

Once you have activated the virtual environment, open Qt Creator and in:

**File > Open File or Project..**

or also faster with the **"Open Project..."** button, find your Python/Qt Creator project folder and open the .pyproject file, and Qt Creator will automatically detect the venv virtual environment.

![](https://blogger.googleusercontent.com/img/a/AVvXsEgDd3Lett5CQ3VfbwBxAt94GxI5P9glGv3fLUzj3EbrMfMEnaiMhSxVFtC7A3Gnem8AdCXXRj8bzUtsiOsc3qJVbLfbWYUfvKAW0a6yRtSC5g5GK6urbqIt0ThIXP7yZSyo0nBlyzrtTEwgENG_TSnZY6sOwn-KsTfxsAoRUzOotFsxMbhABCDZKcJQhMs/s960/07%20abrir%20el%20proyecto%20python.png)

##  STEP 4: install PySide6 from Qt Creator

👉 Click the **"Install"** button that will appear in Qt Creator:

![](https://blogger.googleusercontent.com/img/a/AVvXsEi79urMpy5VJY8bDfIvhh8aff1TNy-3aqO6_HIbcPCsNOKi9yMHfeozF2B6ejNI-ABIaQ8D1T4ndPQ5ga__GG9gtvBdPV07OPUtrbTAupjENfVS00eBENS6WAstbUOMynnytvQoGsj6LG73XXsQTtSEsSi3iF3tfCtsOYgkivPkiYK5q1X_7avqZDnZm3s/s1023/08%20Instala%20PySide6%20y%20PyLS.png)

with this:

✔ Qt Creator will use the virtual environment
✔ The installation will be completed correctly
✔ The `externally-managed-environment` error will not appear

**It also installs PLS.-** That message will appear, I install it.

**Why does it work?.-** Because now Qt Creator **no longer uses the system Python**, but the Python inside the virtual environment:

👉 This environment is not restricted by Debian
👉 It lets Qt Creator use `pip` without conflicts

![](https://blogger.googleusercontent.com/img/a/AVvXsEizGjAKIAGWgYH-47ROIuHyG5yLLC_cxvMJEHA4PZrX3pxqy6G6uIguYAxV9f0v5cKOgG4HfBRruo0QbsGNLzq-Ile3P_JWUtxZEETiiVcTklZmElQPKMBv7N6wu-kmLutMx0Af_Zr2ZzE_IavWoCUflSZu6BjbqrYpiljUAKv8tOPz7gBYCb8sUvblmPw/s1019/09%20Instalados%20correctamente%20PySide6%20y%20PyLS.png)

## STEP 5: Create Hello World application

In Qt Creator double-click the file on the left:

main.py

and delete all its content

### Example with PySide6

Place the following code there:

```python
import sys
from PySide6.QtWidgets import QApplication, QLabel

app = QApplication(sys.argv)

label = QLabel("¡Hola mundo desde PySide6!")
label.resize(300, 100)
label.show()

sys.exit(app.exec())
```

and save with "**Ctrl + S**" or in "**File > Save**"

### ▶️ Run the application

* Click **Run (▶)**
  or
* Press `Ctrl + R`

👉 A window will open with the message:

**¡Hola mundo!**

![](https://blogger.googleusercontent.com/img/a/AVvXsEjUekR96ToXLoDgykdFnHMyyG8fW9BJfmsjdn1OhAW17IgD2BnvuuVnXhG0hFBMkEpEfro34rb3NMmlA1W8bLZq0N2jPIlzKv8klv5z4AkJmiqlebiZNWMFh7PoK_wiwTr-5N6GkxijokpfXpO8FBDazT3aiHYtB_d2sIryiJ7K-UC_vLOVRjtlTYQbTvs/s1021/10%20Hola%20mundo.png)

### Example with PyQt6

You can also replace the previous code with the following and it will work the same:

```python
import sys
from PyQt6.QtWidgets import QApplication, QLabel

app = QApplication(sys.argv)

label = QLabel("¡Hola mundo desde PyQt6!")
label.resize(300, 100)
label.show()

sys.exit(app.exec())
```

If you have an App made with PyQt6 it will work the same. Click **Run (▶)** or press `Ctrl + R` and it will work.

### How to deactivate the venv? (skip if you are working in your virtual environment)

After you finish doing what you were developing, to exit the virtual environment, in the terminal where something similar to this appears:

```bash
(venv) tuusuario@tumaquina:...
```

to exit the virtual environment simply run:

```bash
deactivate
```

and it will close.

###  Key difference with C++

👉 Kits are NOT used here
👉 The program is NOT compiled
👉 Qt Creator acts as editor + launcher

### About IDEs

If you work a lot with Python:

👉 Qt Creator works well
👉 But tools such as:

* VS Code
* PyCharm

👉 could also be usable, but in Qt Creator there is the tool to design interfaces, mentioned below.

---

# 12. Create an interface with Qt Designer + use it in PyQt6

One of the fastest ways to create graphical interfaces in Qt is by using **Qt Designer**, a visual tool where you can design windows by dragging components.

Then you can use that design directly in Python with **PyQt6** or **PySide6**.

## What is Qt Designer?

It is a visual tool included with Qt that lets you:

✔ Create interfaces without programming
✔ Drag buttons, texts, layouts, etc
✔ Save the design to a `.ui` file


## 1. Open Qt Designer

You can open it in several ways:

From the terminal:

```bash
designer
```

or from the programs look for:

Qt 5 Designer

## 2. Create an interface

1. Select:

👉 **Main Window**

2. Click **Create**

## 3. Design the window

Now you can:

* Drag a **QPushButton**
* Drag a **QLabel**
* Change texts from the right panel

Example:

👉 Change the button text to:

```
Click aquí
```

👉 Change the label text to:

```
Hola mundo
```

## 4. Save the file

Save the file as:

```bash
main.ui
```

## 5. Convert `.ui` to Python

PyQt6 needs to convert the `.ui` file to Python code.

Run:

```bash
pyuic6 main.ui -o ui_main.py
```

👉 This will generate:

```
ui_main.py
```

you can upload this file to an AI and get help from it to develop the idea you had in mind, since it will help you with the necessary code.

--

## The PyQt6 package can be installed in two ways, `apt` or `pip`, on Linux

### Installation with pip

The PyQt6 package can be installed like this for the VENV virtual environment:

```bash
pip install PyQt6
```

this type of installation is for the venv virtual environment.

👉 Many developers use a virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
pip install PyQt6
```

To use it on Windows this type of installation is also used, but there are other commands to activate the virtual environment; you must look that up.

---

### Installation with deb package

In the repositories of MX Linux 23 based on Debian 12 and derivatives there is also this package:

```bash
sudo apt install python3-pyqt6
```

you can check availability at:

[http://packages.debian.org/python3-pyqt6](http://packages.debian.org/python3-pyqt6)

Also on Ubuntu and flavors, and derivatives:

[https://packages.ubuntu.com/python3-pyqt6](https://packages.ubuntu.com/python3-pyqt6)

this type of package is used when in a program being developed all packages are in the Linux distribution and you do not want to use venv; that way you work directly and faster (this is generally what I do).

---

# References

Qt for Python (PySide6) – Official documentation  
[https://doc.qt.io/qtforpython/](https://doc.qt.io/qtforpython/)  

PyQt6 – Official documentation  
[https://www.riverbankcomputing.com/static/Docs/PyQt6/](https://www.riverbankcomputing.com/static/Docs/PyQt6/)  

Qt Creator – Official documentation  
[https://doc.qt.io/qtcreator/](https://doc.qt.io/qtcreator/)  

Python venv – Virtual environments (official documentation)  
[https://docs.python.org/3/library/venv.html](https://docs.python.org/3/library/venv.html)  

PEP 668 – Externally Managed Environments  
[https://peps.python.org/pep-0668/](https://peps.python.org/pep-0668/)  

python-lsp-server (modern PyLS)  
[https://github.com/python-lsp/python-lsp-server](https://github.com/python-lsp/python-lsp-server)  

Qt Designer – Official manual  
[https://doc.qt.io/qt-6/qtdesigner-manual.html](https://doc.qt.io/qt-6/qtdesigner-manual.html)  

PyQt6 package on Debian  
[https://packages.debian.org/python3-pyqt6](https://packages.debian.org/python3-pyqt6)  

---

God bless you

---
