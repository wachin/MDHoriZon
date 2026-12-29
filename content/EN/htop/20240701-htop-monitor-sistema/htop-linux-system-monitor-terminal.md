---
description: "htop is an interactive system monitor for the terminal: it shows processes, CPU, memory and swap, and lets you search, filter and kill processes."
tags:
  - htop
  - system monitor
  - terminal
  - processes
alternate: ES/htop/20240701-htop-monitor-sistema/uso-en-terminal
---
# Linux system monitor for the terminal: htop

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/monitores-del-sistema-de-linux-para-terminal.html

---

`**htop**` is an interactive system monitoring program for Unix systems, including Linux. It provides a terminal user interface to see the processes running on the system in real time. Here is a summary of its main features:

  1. **Interactive Interface**: Unlike the `top` tool, `htop` allows a friendlier and more visual interaction with system information. You can scroll and select processes to see more details or perform specific actions.
  1. **Process Visualization**: It shows a hierarchical list of running processes, organised by resource usage such as CPU and memory. It also lets you see the process tree to better understand the relationships between them.
  1. **Resource Usage**: It provides bar graphs for CPU load (split by core), memory and swap usage, making it easy to quickly identify bottlenecks in system performance.
  1. **Actions on Processes**: It lets you send signals to processes (such as terminating or killing a process), change process priority (nice value) and more, all from the same interface.
  1. **Customization**: It offers a wide range of configuration options to adjust the display according to your preferences, including colours, visible columns and more.
  1. **Search and Filtering**: It includes search and filtering features that let you quickly find and focus on specific processes.
  1. **Keyboard Shortcuts**: It uses keyboard shortcuts to perform tasks quickly and efficiently, such as killing processes, changing priorities and navigating the process list.

In short, `htop` is a powerful and flexible tool for system monitoring, ideal for system administrators and advanced users who need an efficient way to manage and diagnose their system's performance.

To install it:

    sudo apt install htop

and to use it, type it right there in the terminal:

    htop

![](images/image_001.webp)

in my case 0 and 1 are the two processors of my computer, then there is the RAM and the Swap, and from there down, what the applications are using

God bless you
