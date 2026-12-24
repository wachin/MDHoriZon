---
description: "In the Kate text editor it is possible to enable features such as automatic formatting or code autocompletion while typing, similar to what happens in…"
tags:
  - debian
  - kde
  - apt
  - python
alternate: ES/Kate/20250102-Activar-formato-automático-Cliente-LSP-en-Kate,-Esquema-de-Símbolos/Cliente-LSP
---
# Enable automatic formatting or autocompletion with LSP Client (python3-pylsp) in Kate ("Symbol Outline" for python and other languages)

![](images/Portada.webp)

In the **Kate** text editor it is possible to enable features such as **automatic formatting** or **code autocompletion** while typing, similar to what happens in VS Code.

The following image shows the Kate Text Editor with autocompletion enabled for the Python programming language:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjriKu6hb2bXSOYM8PDXX-e5BO8bG1Znj_3wLEohTWG5PjDmDiI81CYXGV8A9D8rbc5FtEwXzYMROGpu9oAfwih7sz1-6iI-flEHuTHxUDJ16vV6WivxBgU8-9bFEeyHJ7qxH3hJunnvNB97hb8QIq5slpyUfmY5DIdVJFsNTgguOg-JbkPGI9yg2isjM0/s965/Cliente%20LSP%20funcionando%20en%20archivo%20python.png)

---

## Dependencies

We need to install the main package:

```bash
sudo apt install python3-pylsp
```

This package automatically installs `python3-docstring-to-markdown`.

Repository:
[https://github.com/python-lsp/docstring-to-markdown](https://github.com/python-lsp/docstring-to-markdown)

> ⚠️ Note: this package is mainly for 64-bit systems.

---

## Packages for autocompletion, code analysis and advanced features

In order for autocompletion, code analysis and advanced features to work correctly (as seen in the screenshots), install

```bash
sudo apt install python3-rope python3-autopep8 python3-flake8 python3-pycodestyle python3-mccabe python3-pyflakes
```

### What does each package provide?

* **python3-rope**
  Improves autocompletion and allows refactoring code (correctly renaming variables throughout the project).

* **python3-autopep8**
  Automatically formats code following the PEP 8 standard.

* **python3-flake8**
  Detects errors, unused variables and bad practices in real time.
  
+ **python3-pycodestyle?**
It is a Python code style checker

+ **python3-mccabe**
Analyzes code complexity.

+ **python3-pyflakes**
Detects logic errors in the code.

---

### Result after installing these packages

At the bottom of Kate, messages like these will appear:

```
lint: pyflakes [100%]
lint: pycodestyle [100%]
lint: mccabe [100%]
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEieRnuILLP1XdejnwHOdvnculhEI1oX7zmNYIRHG3dLidCBO_HbNW8i-wBFgpNtKut1QXU8P9rzWdniWFJiwmt9lxsbrs26Bjb7gFEzBWEmnScg06A1n6sSvUbpQhoMhXwEJFslPm_pEjQbGQlRighLacxJAIF4-XeaPxBt8JVQBnfBDuBsj_AgpZBnx5Y/s752/Cliente%20LSP%20activados%20pyflakes%20pycodestyle%20mccabe.png)

This indicates that the code is being analyzed correctly in real time.

---

## 📦 Additional suggested packages

The `python3-pylsp` package suggests other optional packages that can be installed:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjYbzfF67ucnqpTjlvruoJuNnpLCVOQg7_SlsZiQ2zK6Q09ECYLAIqxvSrhSUu4PGySHwCLQXEn0WRqjpktX0uapSr12q8iJqLIagZU4T8g7Zx6Dwb36UihAlOULosGRvIh7OScD5tPSPtxSocrgv4H1jtK3fyd7dlzU8Rsaqq9b2eqyVCSGZzXI4Sj118/s706/paquete%20python3-pylsp%20sugedidos.png)

### flake8

Code checker that uses pycodestyle and pyflakes.

### pylint

More advanced static code analyzer that detects errors and improves code quality.

It includes tools such as:

* pyreverse (UML diagrams)
* symilar (similarity detector)

### python3-pydocstyle

Checks code documentation (docstrings).

### python3-whatthepatch

Allows analyzing patch files.

### python3-yapf

Another code formatting tool (an alternative to autopep8).

---

## ⚙️ Enable the LSP Client in Kate

After installing the packages:

1. Close Kate if it is open.
2. Open Kate again.
3. Open a `.py` file

A message will appear asking to start the LSP server. Press **Yes**:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhaSTqxR1Al3JTLruRiRWYsocU3YtSh6Exzm1Kv-w3YQ1VtozKAS80Qjpe9wYgm4AffjCWzYMNuBglJlzxs4OdbTehRjNOmExV_am_Xm_s7Jkirm3siMT-KGuQU9rgQOk_NwiOaYj_WBewAPU5FprWkfPkJQ1nIhmjZWQiYtCwyFv9SbLzfvOQReFk0jZg)

If it does not appear, you can enable it manually:

**Preferences → Configure Kate → Plugins → LSP Client**

When you enable it, it will appear in the left panel:

👉 **Symbol Outline**

![](https://blogger.googleusercontent.com/img/a/AVvXsEhnIJmg9vpFfvRDutmnXtoQioA_d4RsZBhKhOwGvg6ZP5Cx1t_YqYWhxJdf9tpiQzEk-xU7M1xzmYokySKmGk0HfJlTMa6vkfpWwZCcHwexloiGPW2mFq_fmUnb5d6C2832pwiIU0TVLxCfQyFz2zZg5CjoQucfGpbyhCYNBMNQA_AybiZpWQhsrmQVsWs)

that **symbol outline** shows me all the **methods**; in the example in the image above I clicked on the method:

**open_dropped_file**


---

## Add manual configuration (for non-KDE systems)

If you use Debian or another non-KDE environment and it does not work correctly (only if it does not work correctly):

Run:

```bash
kate ~/.config/kate/lspclient/settings.json
```

Copy the content from:  

[https://github.com/KDE/kate/blob/master/addons/lspclient/settings.json](https://github.com/KDE/kate/blob/master/addons/lspclient/settings.json)  

Paste the content into the `settings.json` file and save.

---

When you restart Kate:

* Code analysis will be enabled
* The program outline will appear
* Autocompletion will work correctly

---

## Marksman (Markdown LSP)

This add-on is used to write in Markdown with code assistance and artificial intelligence from the comfort of your favorite editor.

If you open a `.md` file, and you notice that in Kate on the **Output** tab a link will appear to install Marksman:  

[https://github.com/artempyanykh/marksman/](https://github.com/artempyanykh/marksman/)  

Instructions:  
[https://github.com/artempyanykh/marksman/blob/main/docs/install.md](https://github.com/artempyanykh/marksman/blob/main/docs/install.md)  

But I have not installed it yet.

> ⚠️ Note: It is not available for 32-bit Linux.

---

## References

**How to enable Kate's LSP Client for HTML and PHP?**  
[https://www.reddit.com/r/kde/comments/y34v70/how_to_enable_kates_lsp_client_for_html_and_php/](https://www.reddit.com/r/kde/comments/y34v70/how_to_enable_kates_lsp_client_for_html_and_php/)  

**Kate - LSP Client Status**  
[https://kate-editor.org/post/2020/2020-01-01-kate-lsp-client-status/](https://kate-editor.org/post/2020/2020-01-01-kate-lsp-client-status/)  
