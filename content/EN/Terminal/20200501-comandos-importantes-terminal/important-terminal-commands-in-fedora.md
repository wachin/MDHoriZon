---
description: "How to raise permissions to root on Fedora with su and manage the system with dnf update, dnf upgrade and program installation."
tags:
  - fedora
  - dnf
  - root
  - terminal
  - commands
alternate: ES/Terminal/20200501-comandos-importantes-terminal/fedora-linux
---
# Important Terminal commands in Fedora

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/comandos-importantes-para-terminal-en.html

---

**Raising permissions to Root**

In Fedora it is not like in Ubuntu, where sudo is used; it is very likely that it is not configured for raising permissions (although it can be), what you do is type in the terminal:

    su -

you enter the Super User password (not the user password) with which you installed it, and you will enter as the Root user 

**Updating repositories in Fedora and Upgrading:**

while as root, type:

    dnf update

that one updates the repositories, and the next one applies all the updates:

    dnf upgrade

To install programs, for example to install kate:

    dnf install kate

and at the end of using Root you must type in the terminal:

    exit

that closes the terminal so that you avoid using the terminal as Root, lest you open some program as Root and edit some file that way and then as a normal user you cannot open it, or that you delete some system file and then have to reinstall your operating system.
