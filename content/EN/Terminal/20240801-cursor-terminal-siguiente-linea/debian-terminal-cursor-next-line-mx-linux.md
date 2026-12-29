---
description: "How to customize the Debian PS1 prompt in .bashrc so the cursor appears on the next line while keeping the default colors, as in MX Linux."
tags:
  - debian
  - terminal
  - prompt
  - bashrc
  - mx linux
alternate: ES/Terminal/20240801-cursor-terminal-siguiente-linea/debian-como-mx-linux
---
# Customizing the Debian Terminal So the Cursor Appears on the Next Line, Like in MX Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/terminal-de-debian-como-en-MX-con-promt-en-siguiente-linea.html

---

MX Linux has a special configuration in the terminal; I need to do the following

1.) Keep the Debian prompt with its default colors. 

2.) Modify the prompt so that the cursor appears on the next line, not as Debian brings it by default: 

**Debian prompt**

    usuario@maquina:~$

and: 

**MX Linux prompt**

    usuario@maquina:~
    $

3.) I do not want MX Linux's specific colors, but rather to keep Debian's default colors. 

**The prompt** (or "indicador" in Spanish) is essentially the "invitation" that the terminal gives you to enter a command. It is the part of the command-line interface that tells you the system is ready to receive instructions.

## The solution

The key to achieving what I need is to add a line break (**\n**) in Debian's prompt definition (PS1), keeping the rest of the original configuration. This is done by modifying the PS1 line in my .bashrc file.

The following section previously looked like this in Debian: 

    if [ "$color_prompt" = yes ]; then
        PS1='${debian_chroot:+($debian_chroot)}\[\033[01;32m\]\u@\h\[\033[00m\]:\[\033[01;34m\]\w\[\033[00m\]\$ '
    else
        PS1='${debian_chroot:+($debian_chroot)}\u@\h:\w\$ '
    fi

and now it looks like this: 

    if [ "$color_prompt" = yes ]; then
        PS1='${debian_chroot:+($debian_chroot)}\[\033[01;32m\]\u@\h\[\033[00m\]:\[\033[01;34m\]\w\[\033[00m\]\n\$ '
    else
        PS1='${debian_chroot:+($debian_chroot)}\u@\h:\w\n\$ '
    fi

This modification: 

 1.) Keeps the conditional structure that Debian uses to determine whether to use colors or not. 

 2.) Adds **\n** right before **\$** in both options (with and without color). 

 3.) Preserves Debian's original color codes (**[\033[01;32m]** for green and **[\033[01;34m]** for blue). 

## Comparison in Meld of before and after

On the left the modified file and on the right the original: 

![](images/image_001.webp)

The result is a prompt that:  

  * Keeps Debian's default colors.
  * Places the cursor (where you type commands) on the next line. 

This solution meets your requirement of having an appearance similar to MX Linux (with the cursor on the next line), while keeping Debian's characteristic style and colors.

## Why I need a configuration like MX Linux's

To make tutorials and so that the terminal window does not take up much horizontal space 

God bless you
