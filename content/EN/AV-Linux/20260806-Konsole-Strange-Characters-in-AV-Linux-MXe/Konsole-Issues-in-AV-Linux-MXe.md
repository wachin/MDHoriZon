---
description: "If you are using AV Linux MXe and decide to install Konsole as an alternative terminal to Terminology, a message may appear when you open Konsole…"
tags:
  - av-linux
  - linux
  - konsole
  - apt
alternate: ES/AV-Linux/20260806-Konsole-caracteres-extraños-en-AV-Linux-MXe/Konsole-molestias-AV-Linux-MXe
---
# Solution: Konsole shows “not directly running in terminology” and strange characters on AV Linux MXe

![](images/Portada.webp)

If you are using **[AV Linux MXe](https://www.bandshed.net/avlinux/)** and decide to install **Konsole** as an alternative terminal to **Terminology**, a message similar to the following may appear when you open Konsole:

```bash
not directly running in terminology
usuario@avlmxe:~
$ B4445
```

In my case, the most annoying problem was `B4445`, because it appeared automatically on the command line and I had to delete it manually before I could type.

In this tutorial we will see what the cause is and how to fix it without disabling AV Linux's customizations for Terminology.

## Why install Konsole on AV Linux MXe?

AV Linux MXe includes **Terminology** as one of its terminals. However, it can be convenient to install Konsole, especially if we use command-line applications that generate quite a lot of information, such as **Codex CLI**, development tools, builds, logs, etc. Konsole lets you comfortably use the terminal history or *scrollback* to review text that appeared earlier.

We can install it on AV Linux MXe with:

```bash
sudo apt update
sudo apt install konsole
```

## The problem

After installing Konsole, opening a new terminal could show something like:

```bash
not directly running in terminology
usuario@avlmxe:~
$ B4445
```

The first message already gives us an important clue:

```bash
not directly running in terminology
```

Some component configured for **Terminology** is also trying to run inside **Konsole**.

## Check whether the problem is in `.bashrc`

A very simple way to check whether the behavior comes from our Bash configuration is to start an instance of Bash that does not load the `.bashrc` file:

```bash
bash --norc
```

In my case it showed:

```bash
bash-5.2$
```

Then I did a test:

```bash
echo "Prueba"
```

and I got:

```bash
Prueba
bash-5.2$
```

The problem no longer appeared.

This was a clear sign that we had to check the configuration normally loaded by Bash.

## Search for references to Terminology

We can search for some terminal-related instructions inside our configuration files:

```bash
grep -nEi 'terminology|term|printf|echo|escape|osc|4445' \
  ~/.bashrc ~/.profile ~/.bash_profile ~/.bash_login 2>/dev/null
```

In my AV Linux MXe installation, among other things, this appeared:

```bash
/home/usuario/.bashrc:128:#AVL-MXe TERMINAL CUSTOMIZATION
/home/usuario/.bashrc:171:function setTextStyle() { echo -en "$1"; }
/home/usuario/.bashrc:173:#TERMINAL_TEXT_IMAGE (OPTIONAL)
/home/usuario/.bashrc:174:tycat /usr/local/share/icons/custom/terminal-text.png
```

Here we find a particularly important clue:

```bash
tycat /usr/local/share/icons/custom/terminal-text.png
```

## The origin of the problem: `tycat`

`tycat` is a tool related to **Terminology** that lets you display graphical content inside that terminal.

In AV Linux MXe, the file:

```bash
~/.bashrc
```

has a customization that runs:

```bash
tycat /usr/local/share/icons/custom/terminal-text.png
```

The problem is that `.bashrc` is also loaded when we open **Konsole**.

Therefore, the instruction designed for Terminology ends up running inside Konsole.

We can also check some variables of our terminal with:

```bash
echo "TERM=$TERM"
echo "TERMINOLOGY=$TERMINOLOGY"
echo "SHELL=$SHELL"
```

In Konsole, in my case, I got something similar to:

```bash
TERM=xterm-256color
TERMINOLOGY=
SHELL=/bin/bash
```

The interesting part is:

```bash
TERMINOLOGY=
```

The variable is empty because we are running **Konsole**, not Terminology.

We can use precisely this to fix the problem.

# Solution

First it is advisable to create a backup of our `.bashrc`:

```bash
cp ~/.bashrc ~/.bashrc.backup
```

Now we edit it:

```bash
gedit ~/.bashrc
```

We look for these lines:

```bash
#TERMINAL_TEXT_IMAGE (OPTIONAL)
tycat /usr/local/share/icons/custom/terminal-text.png
```

and replace them with:

```bash
#TERMINAL_TEXT_IMAGE (OPTIONAL)
# Show the image only inside Terminology
if [ -n "$TERMINOLOGY" ]; then
    tycat /usr/local/share/icons/custom/terminal-text.png
fi
```

We save the file 

## What does this modification do?

The condition:

```bash
if [ -n "$TERMINOLOGY" ]; then
```

checks whether the variable `TERMINOLOGY` contains any value.

If we are inside Terminology, this will run:

```bash
tycat /usr/local/share/icons/custom/terminal-text.png
```

and then the condition ends:

```bash
fi
```

On the other hand, if we open Konsole and the variable `TERMINOLOGY` is empty, Bash will simply skip running `tycat`.

This way we do not need to remove the customization that AV Linux MXe prepared for Terminology.

## Apply the changes

We can immediately apply the new configuration by running:

```bash
source ~/.bashrc
```

We can also close Konsole completely and open it again.

Now the prompt should appear normally:

```bash
usuario@avlmxe:~
$
```

without:

```bash
not directly running in terminology
```

and, especially, without the strange characters such as:

```bash
B4445
```

# Why not simply remove `tycat`?

We could also comment out the line:

```bash
#tycat /usr/local/share/icons/custom/terminal-text.png
```

but that would disable that customization also when we used Terminology.

The conditional solution is cleaner:

```bash
if [ -n "$TERMINOLOGY" ]; then
    tycat /usr/local/share/icons/custom/terminal-text.png
fi
```

This way we can use **Terminology and Konsole on the same system**, and each terminal receives only the configuration that corresponds to it.

## Restore the previous configuration

If we made a mistake or want to return to the original `.bashrc`, we can use the backup:

```bash
cp ~/.bashrc.backup ~/.bashrc
```

and reload it:

```bash
source ~/.bashrc
```

# Conclusion

The problem was not really in **Konsole**, but in a customization included in AV Linux MXe's `.bashrc` for **Terminology**.

The instruction:

```bash
tycat /usr/local/share/icons/custom/terminal-text.png
```

was also run when starting Konsole, even though `tycat` is meant to work with Terminology.

The solution is to run it conditionally:

```bash
if [ -n "$TERMINOLOGY" ]; then
    tycat /usr/local/share/icons/custom/terminal-text.png
fi
```

After making this change, Konsole can open normally without showing:

```bash
not directly running in terminology
```

or leaving `B4445` written on the command line.

This solution is especially useful if we want to keep **Terminology** installed and preserve AV Linux MXe's customizations, but use **Konsole** as our usual terminal.
