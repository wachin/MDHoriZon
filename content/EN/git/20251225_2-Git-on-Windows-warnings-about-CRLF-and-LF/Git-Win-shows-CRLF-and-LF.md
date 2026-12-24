---
description: "I was working on my GitHub repository from Windows 10 and, when trying to add files, Git showed me this message:"
tags:
  - linux
  - python
  - git
  - github
alternate: ES/git/20251225_2-Git-en-Windows-advertencias-sobre-CRLF-y-LF/Git-Win-muestra-CRLF-y-LF
---
# Git on Windows shows warnings about CRLF and LF: what it means and how to fix it

![](images/Portada.webp)

### ❓ The problem

I was working on my GitHub repository from Windows 10 and, when trying to add files, Git showed me this message:

```
warning: in the working copy of 'normalizar audios colección con Audacity/Normalizar audio con audacity.md', 
LF will be replaced by CRLF the next time Git touches it

warning: in the working copy of 'cli_html_fixer_mod.py', 
LF will be replaced by CRLF the next time Git touches it

warning: in the working copy of 'pandoc Windows Converter menú.md', 
LF will be replaced by CRLF the next time Git touches it
```

At first glance it looks like an error, but it is actually **an important warning** that can cause many problems if it is not understood.

---

## What do LF and CRLF mean?

Text files use a special character to indicate a line break (when we press Enter):

| System        | Line break type |
| ------------- | --------------- |
| Linux / macOS | LF (`\n`)       |
| Windows       | CRLF (`\r\n`)   |

My repository was created on Linux, so all files use **LF**, which is the correct format for scripts, Markdown, Python, Bash, etc.

When Git on Windows detects files with LF, it tries to convert them to CRLF automatically, and that is why it shows that warning.

---

## ⚠ Why is this a problem?

If Git starts converting line breaks:

* Scripts may stop working
* Pandoc may produce strange results
* Python may fail
* Git may mark files as "modified" when they are not really modified

This is especially dangerous when you work on cross-platform projects (Linux + Windows), as in my case.

---

# The correct solution

The solution is to tell Git to **not convert line breaks** and to always use the Linux format (LF), even on Windows.

In PowerShell or Git Bash run:

```bash
git config --global core.autocrlf false
git config --global core.eol lf
```

This tells Git:

> "Do not convert the files to Windows format. Always keep Linux format."

---

## Repository cleanup

After changing the configuration, you have to clean the Git index so that it reads the files correctly again:

```bash
git rm --cached -r .
git reset --hard
```

Then add them again:

```bash
git add .
git commit -m "Normalize line endings to LF"
```

This **does not delete your files**, it only reindexes them correctly.

---

##  Permanent protection (recommended)

To prevent this from happening again, create a file called `.gitattributes` in the root of the repository with this content:

```
* text=auto eol=lf
```

Then save and push the change:

```bash
git add .gitattributes
git commit -m "Force LF line endings"
```

This guarantees that **all collaborators**, whether they use Windows or Linux, work with files in the correct format.

---
