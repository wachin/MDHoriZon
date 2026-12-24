---
description: "To list methods, functions, classes, etc. in Visual Studio Code this is called:"
tags:
  - linux
  - python
  - html
alternate: ES/Visual-Studio-Code/20260406-Visual-Studio-Code,-Outline-(Esquema-de-símbolos)/VS-Code-outline
---
# Visual Studio Code “Outline” (Symbol Outline)

![](images/images/Portada.webp)

To list methods, functions, classes, etc. in [Visual Studio Code](https://code.visualstudio.com/) this is called:

👉 **Outline (Esquema / Outline View)**

## Requirements

**To see the symbol outline in a Python file** we need to have Microsoft's Python extension installed:

[https://marketplace.visualstudio.com/items?itemName=ms-python.python](https://marketplace.visualstudio.com/items?itemName=ms-python.python)  

## ✅ Side panel

1. Go to the left panel, while in the Explorer open a `.py` file  
3. Look below for the section:  

👉 **OUTLINE**  

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEits8yUhbh3pdq7rIOlumq17X_ZGZ4aAmHKIGBq1yuNUmxeTW_zv6lbaBFQ_0k_I_XA7mrvJAZPOVnSmAepL1IpAcy4FVdQMYh2Of2YD4ZfBKFLoHm0oL4txM7jgve_g1eTMu_2jBEaYToMF05X1oQwVpXPaARk198tdjXLuIz8iIigOQhHgVHtf_pjy9I/s765/VS%20Code,%20Explorer%20-%20outline.png)

Click on it and there you will see:  

* Classes
* Methods
* Functions
* Variables

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnoKrEruzmOzGykwSXdI9bUZwXc5uvGNufcUR0EOAzgayW0peSz-fzD8LuyP6oofWeebAAI3LsQ04UkeinjplNYUjy1QF1NEAxEE4pi3O43oCJIcrSf3zHAT8WkHlcFUglpcKxCGVLHN-Qkxq-DqqMP6tUByxXQQtKYRcT_q311vL4lTB5St8BYx0ur6M/s785/VS%20Code,%20outline,%20clic%20en%20un%20método.png)


## What appears under a class in Outline?

When we expand a class like the one seen in the file in the image above:

```python
class MainWindow(QMainWindow):
```

in the **Outline** panel, in this example we will see elements such as:

* `__init__`
* `temp_min`
* `temp_max`
* `brightness_min`
* `central`
* `main_layout`

👉 These elements represent **the internal components of the class**.

---

## Simple explanation

```
MainWindow (Class)
 ├─ __init__           → Method (function of the class)
 ├─ temp_min           → Variable (attribute)
 ├─ temp_max           → Variable (attribute)
 ├─ brightness_min     → Variable (attribute)
 ├─ central            → Internal object
 └─ main_layout        → Internal object
```

---

## Types of elements that Outline shows

### 1 Methods

Example:

```python
def __init__(self):
```

👉 It is a function inside the class
👉 It runs when the object is created

---

### 2️ Attributes (variables)

Example:

```python
self.temp_min = 2000
self.temp_max = 6500
```

👉 They are data that belong to the class

---

### 3️ Internal objects

Example:

```python
self.central = QWidget()
self.main_layout = QVBoxLayout(self.central)
```

👉 They are components that the class uses internally

---

## What is this for?

The Outline panel allows:

* Navigating quickly through the code
* Going directly to variables or methods
* Understanding the structure of a class without reading the whole file

---

## 💡 Important note

Unlike other editors, Visual Studio Code does not only show:

* classes
* functions

but also:

✅ attributes (`self.variable`)  
✅ internal objects  
✅ complete structure of the class  

---

# Extension `AZ AL Dev Tools/AL Code Outline`

Alternative to see only classes and methods (like in [Kate on Linux](https://facilitarelsoftwarelibre.blogspot.com/2025/01/kate-habilitar-autocomplementado-con-python3-pylsp.html))

In Visual Studio Code, the **Outline** panel shows a very complete view of the code:

* Classes
* Methods
* Functions
* Variables (attributes)

But in some cases it can be **too detailed**, since it also shows internal variables such as:

```
temp_min
brightness_min
central
main_layout
```

---

## Solution: use an alternative extension

If you want a cleaner view (similar to **Kate on Linux**), you can use the extension:

📎 **AZ AL Dev Tools/AL Code Outline**   
[https://marketplace.visualstudio.com/items?itemName=andrzejzwierzchowski.al-code-outline](https://marketplace.visualstudio.com/items?itemName=andrzejzwierzchowski.al-code-outline)  

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtP83Czn8eHbD8bIyMCGgfrC8fZAAfa2ONd7otn-xQLq7UETbTAZdz06U6m2eA_wdtJ4-eBekd0SMfkTdpUnM9uo-kYFVXvMBetFtei37KYHMtVEmGSlqyHwm1JUVZMXG3nnUtRqMzqKWrJpcujcAY0QdPrQDH68UjilbUW9cM57G0xnsZBBK4qgtsLYQ/s947/AZ%20AL%20Dev%20Tools_AL%20Code%20Outline.png)

---

## What does this extension do?

This extension adds an alternative panel to **Outline**, where you can see:

* Classes
* Methods
* Code structure

👉 **without showing internal variables**

---

## Main advantage

It allows navigating the code in a simpler way:

```
MainWindow
 ├─ __init__()
 ├─ build_temperature_section()
 ├─ build_buttons()
 └─ update_labels()
```

✅ Cleaner  
✅ More focused  
✅ Ideal for large files  

---

## Where it appears

Once installed:

* It is added below the **OUTLINE** panel  
* It works as an alternative view  

---

## ⚠️ Important note

This extension was created mainly for the **AL (Business Central)** language, but:

👉 It also works with other files (such as Python, HTML, etc.)  
👉 It can be used as a replacement for the standard Outline  

In the following gif image the operation of AL OUTLINE:  

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhLGXPWW1WY7WZPG60DAONj5wdGqv6G5w-e99vCXyV0MyuZkG2lVMyVioultk7K30ebV_wkUY2Bnq7LDJGtZOwDjpFRW225s0GF2SYZHvi4gCb7TQvt5IrFAnndvY5j-tVW5s7XP4sPjtkLW3gtExTEwEQU9FtCK9dlPEGpeZVWNH0l_G7mv-wEZKrsQ_I/s800/ALCodeOutline-ezgif.com-video-to-gif-converter.gif)

God bless you
