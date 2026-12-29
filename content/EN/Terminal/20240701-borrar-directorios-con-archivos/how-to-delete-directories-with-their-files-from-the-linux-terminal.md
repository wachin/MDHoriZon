---
description: "Delete directories and all their files and subdirectories from the Linux terminal with the rm -rf command, explaining the -r and -f options."
tags:
  - terminal
  - rm
  - command line
  - deleting directories
alternate: ES/Terminal/20240701-borrar-directorios-con-archivos/terminal-de-linux
---
# How to delete directories with their files from the Linux terminal

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-borrar-directorios-con-sus-archivos-desde-la-terminal-de-linux.html

---

To delete directories along with all their files and subdirectories from the Linux terminal, you can use the `rm` command with the `-r` (recursive) and `-f` (force) options. Here is the command you should use:

    rm -rf /ruta/al/directorio

Breakdown of the command:

  * `rm`: The command to delete files and directories.
  * `-r` or `--recursive`: Deletes directories and their contents recursively.
  * `-f` or `--force`: Forces the deletion of files without asking for confirmation.

**Example:**

To delete a directory called `mi_directorio` in your home directory, you would run:

    rm -rf ~/mi_directorio

**Another Example:**

To delete the directory of a driver whose folder has root permissions:

    sudo rm -rf /usr/src/rts5229-1.07

![](images/image_001.webp)

Keep in mind that using `rm -rf` is very powerful and can be dangerous if it is not used carefully, since it will delete everything with no possibility of recovery. Make sure to double-check the path of the directory you want to delete before running the command.
