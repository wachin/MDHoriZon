---
description: "Did you know that you can turn practically any compatible web page into a standalone application on Linux?"
tags:
  - appimage
  - linux
  - deb
  - github
alternate: ES/Google Chrome/20260924-Como-instalar-una-pagina-web-como-App/web-a-app
---
# How to install a web page as an application on Linux with Google Chrome

![](images/01-canva-instalar-pagina-como-app.webp)

Did you know that you can turn practically any compatible web page into a standalone application on Linux?

You do not need to install Wine, a virtual machine, or look for a `.deb` or AppImage package. **Google Chrome lets you install certain web pages as applications**, creating a standalone window and a shortcut in the Linux applications menu.

For example, we can install **Canva** as if it were a desktop application, even though Canva does not distribute an official Linux application.

In this tutorial we will see how to do it step by step.

---

## What will we achieve?

At the end we will have a standalone application for our web page.

For example:

```text
Canva
├── Standalone window
├── Own icon
├── Shortcut in the applications menu
├── Desktop shortcut
└── No need to open a tab manually
```

The page will still be a web application, but Chrome will handle presenting it in a way much closer to a desktop program.

This is especially useful on Linux distributions where a particular service does not provide a native application.

---

# 1. What do we need?

We only need:

* Linux
* Google Chrome installed
* An Internet connection
* A web page compatible with installation as an application

 

---

# 2. Open the web page

First we open **Google Chrome**.

In this example we will use Canva:

[Canva](https://www.canva.com/?utm_source=chatgpt.com)

We can also use other compatible web services.

Once the page is open, we wait for it to finish loading.

For example:

```text
https://www.canva.com/
```

---

# 3. Open Chrome's menu

Now we click the **three vertical dots ⋮** that appear in the upper right corner of Google Chrome.

In the menu we look for:

**Cast, save, and share**

When you hover over this option, another menu will appear.

We select:

**Install page as app**

The full path is:

```text
⋮
   ↓
Cast, save, and share
   ↓
Install page as app
```

> **Note:** The exact name of some options may change slightly depending on the Google Chrome version and the configured language.

---

# 4. Install the page as an application

Chrome will show the option to install the page as an application.

We confirm the installation.

Chrome will create a standalone web application.

In our example, if we are installing Canva, we will have an application called:

```text
Canva
```

From that moment on, we no longer need to open a Chrome tab and manually type Canva's address every time we want to use it.

---

# 5. Open the application

After installing it, we can open the application from our Linux desktop environment's applications menu.

We can also use the system search and type:

```text
Canva
```

The application will open in a **standalone window**.

This is different from simply having Canva open in a browser tab.

We can have, for example:

```text
Firefox
Chrome
Terminal
Canva
File manager
```

as standalone windows.

---

# 6. Where does Chrome store these applications?

Google Chrome provides a special page to manage installed applications.

In the address bar we type:

```text
chrome://apps
```

and press **Enter**.

There we can see the web applications we have installed.

For example:

```text
+-------------------+
|                   |
|      Canva        |
|                   |
+-------------------+
```

From this screen we can open the application.

---

# 7. How to uninstall an application?

One of the advantages of this method is that we do not have to look for files manually on our system.

We open:

```text
chrome://apps
```

We look for the application we want to remove.

We right-click on it and use the available option to **uninstall it**.

This way we can remove the application when we no longer need it.

---

# 8. Is it really a Linux application?

Here there is an important difference.

When we do:

```text
Install page as app
```

**we are not installing a native Linux program.**

Chrome is creating a web application that uses the browser itself to run the site.

That is why it is better to understand it as a:

**PWA — Progressive Web App**

or installed web application.

The page still works through the web technologies used by the service, but Chrome provides an experience closer to a standalone application.

---

# 9. What advantages does it have?

This method has several advantages.

### We do not need Wine

If a company does not provide a Linux version of its program, we do not necessarily have to use Wine.

We can first check whether there is a web version that can be installed as an application.

### We do not need a virtual machine

We do not need to install Windows inside VirtualBox, VMware, or another virtualization system.

### We do not need to look for packages

We do not have to look for:

```text
programa.deb
programa.rpm
programa.AppImage
```

The web application is managed by Chrome.

### We can have several applications

For example, we could install different web services:

```text
Canva
Google Docs
Google Drive
YouTube Music
ChatGPT
Trello
Notion
```

as long as Chrome allows installing them as applications.

---

# 10. Web applications vs. regular tabs

The difference may seem small, but it is quite convenient.

### Regular web page

```text
Chrome
┌──────────────────────────────────────────┐
│ Tab 1     │ Tab 2     │ Canva │ +       │
├──────────────────────────────────────────┤
│                                          │
│              CANVA                       │
│                                          │
└──────────────────────────────────────────┘
```

### Page installed as an application

```text
Canva
┌──────────────────────────────────────────┐
│                                          │
│              CANVA                       │
│                                          │
└──────────────────────────────────────────┘
```

The second option is especially convenient when we use a particular service frequently.

---

# 11. We can create a desktop full of web applications

One of the interesting possibilities of this system is to use Linux as a kind of **web application center**.

For example:

```text
Internet
   │
   ├── Canva
   ├── Google Drive
   ├── Gmail
   ├── Google Docs
   ├── YouTube
   ├── ChatGPT
   ├── GitHub
   └── Other services
```

Each service can appear as a standalone application.

This can be particularly interesting for Linux users who use services that only offer official applications for Windows or macOS.

---

# 12. Does it only work on Linux?

No.

The ability to install websites as applications is part of Google Chrome and can also be used on other compatible systems.

What is interesting for Linux users is that it partially solves a fairly common situation:

> "This service has an application for Windows and macOS, but it does not have a Linux application."

Before resorting to Wine, we can check whether the service has a sufficiently complete web version and whether Chrome allows installing it as an application.

---

# 13. Practical example: Canva on Linux

In my case I used Canva as an example because Canva currently offers a desktop application for some systems, but not a native Linux application.

On Linux we can do:

```text
Google Chrome
     ↓
Canva.com
     ↓
⋮
     ↓
Cast, save, and share
     ↓
Install page as app
     ↓
Canva
```

Then we can check the installed application from:

```text
chrome://apps
```

And we will have Canva available as a standalone application.

---

# 14. Is it better than installing the Windows application with Wine?

There is no universal answer, but they are two different solutions.

### Installed web application

```text
Web page
     ↓
Google Chrome
     ↓
Web application
```

### Windows application with Wine

```text
Windows program
       ↓
      Wine
       ↓
     Linux
```

If the web service offers practically all the features we need, the web application is usually a much simpler solution.

In addition, we avoid depending on a Windows version of the program and on Wine's compatibility.

---

# 15. An important tip

Not all web pages can be installed as applications.

If, when opening Chrome's menu, the following does not appear:

```text
Install page as app
```

it may mean that the page is not configured to offer that possibility.

In that case we can simply use it as a regular web page.

We must also remember that a web application depends on the page and the service provided by its developer.

If the site changes, removes a feature, or stops working, the web application will also be affected.

---

# 16. Summary

Turning a web page into an application on Linux using Google Chrome is very simple:

```text
1. Open Google Chrome
        ↓
2. Go to the web page
        ↓
3. Press ⋮
        ↓
4. Cast, save, and share
        ↓
5. Install page as app
        ↓
6. Confirm the installation
        ↓
7. Find the application on Linux
```

And to manage the installed applications we can use:

```text
chrome://apps
```

---

## References

- [Install and manage web apps in Google Chrome](https://support.google.com/chrome/answer/9658361)

- [Use web apps – Chrome Web Store Help](https://support.google.com/chrome_webstore/answer/3060053)

- [Canva – Official Website](https://www.canva.com/)

- [Canva – Desktop App](https://www.canva.com/download/)
