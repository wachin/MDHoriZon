---
description: "Those of us who develop software with artificial intelligence agents from the Linux terminal know that permission confirmations can…"
tags:
  - qoder
  - linux
  - yolo mode
alternate: ES/Inteligencia-Artificial/Qoder/20261024-Qoder-CLI-YOLO-mode/Qoder-CLI-yolo-mode
---
# Qoder CLI on Linux: how to enable YOLO Mode and work without constant confirmations

![](images/Portada.webp)

## Introduction

Those of us who develop software with artificial intelligence agents from the Linux terminal know that permission confirmations can interrupt the workflow. Every time the agent needs to run a command, modify files, or perform certain operations, it may stop and request authorization.

**Qoder CLI offers a solution to this problem: YOLO Mode**, a permission mode that lets you work with greater autonomy, avoiding the usual approval requests.

In this entry we will see how to enable it quickly while Qoder is already working on a repository.

## What is Qoder CLI?

Qoder CLI is an artificial intelligence-assisted programming tool that runs directly from the terminal. It lets you work on a repository, analyze code, fix errors, modify files, and develop new features without needing to use a graphical development environment.

Its official page is:

https://qoder.com/cli

From there you can consult information about the tool and find installation instructions for the different supported operating systems.

## What is YOLO Mode?

YOLO Mode is a Qoder CLI permission mode that lets the agent perform its operations without requesting confirmation for each action that would normally require authorization.

The technical name of this mode is `bypass_permissions`.

When it is active, the agent can work more fluidly, which is especially useful during development sessions in which numerous changes are made to the source code.

However, it does not mean that all protections disappear: Qoder keeps some security restrictions for certain destructive operations and sensitive paths.

## How to enable YOLO Mode while Qoder is running

This is the most important part of this guide.

If you have already opened a repository and Qoder CLI is running in the Linux terminal, **you do not need to close the program or start a new session**.

Simply press this key combination:

**Ctrl + Y**

Qoder will switch directly to YOLO Mode, provided the working directory is trusted and the configuration allows this mode to be used.

From that moment on, you will be able to continue working with the agent without the usual permission confirmations.

This shortcut is officially documented by Qoder.

## How to check the other permission modes?

Qoder CLI also lets you switch between the different permission modes using the shortcut:

**Shift + Tab**

You can use it to cycle through the available modes and choose the one that best suits your task.

For example, `accept_edits` automatically approves certain file modifications within the working directory, while other operations, such as terminal commands, may still require authorization.

## Can Qoder be started directly in YOLO Mode?

Yes. If you prefer to enable this mode from the start, you can go into your project directory and run Qoder with the corresponding parameter:

```bash
cd /ruta/a/tu/repositorio
qoder --yolo
```

You can also use the full name of the mode:

```bash
qoder --permission-mode bypass_permissions
```

Both commands let you start a session with YOLO Mode. The directory must be trusted and the security configuration must not block this mode.

## Is it safe to work with all permissions?

YOLO Mode can save time, but it must be used responsibly.

By allowing the agent to perform actions without the usual confirmations, there is a risk that it may modify files incorrectly, run unwanted commands, or delete important information.

That is why, before using it, it is worth taking some precautions:

- Work inside a trusted repository.
- Keep the code under version control with Git.
- Make commits before starting important tasks.
- Keep backups of essential files.
- Review the changes made by the agent before publishing or deploying them.

It is important to remember that YOLO Mode does not make the agent infallible or guarantee that its modifications are correct.

## Installing Qoder CLI

For those who have not installed the tool yet, the official page is:

https://qoder.com/cli

The official documentation provides instructions for Linux, macOS, and Windows.

On Linux and macOS, the recommended method uses this command:

```bash
curl -fsSL https://qoder.com/install | bash
```

On Windows PowerShell you can use:

```powershell
irm https://qoder.com/install.ps1 | iex
```

There are also instructions for Windows CMD on the official page. It is worth consulting the documentation before installing or updating the tool, since requirements and procedures may change.

## Conclusion

For those of us who develop software with artificial intelligence agents from the Linux terminal, knowing the Qoder CLI shortcuts can considerably improve the workflow.

The **Ctrl + Y** combination lets you enable YOLO Mode directly during an ongoing session, without having to close Qoder or restart the work.

It is an especially useful feature for developing programs, refactoring code, and performing repetitive tasks in repositories, provided it is used with the necessary precautions.

**Official documentation:**

- Qoder CLI: https://qoder.com/cli
- Permissions and YOLO Mode: https://docs.qoder.com/cli/permissions
- Installation and updates: https://docs.qoder.com/cli/installation

*Exploring these tools and learning to use them correctly lets us make better use of artificial intelligence to develop software from the Linux desktop and keep control over our projects.*
