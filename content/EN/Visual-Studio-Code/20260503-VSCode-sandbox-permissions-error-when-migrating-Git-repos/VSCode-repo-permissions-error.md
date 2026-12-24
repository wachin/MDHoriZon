---
description: "If you are a developer and work with Visual Studio Code, it is likely that you have faced this problem or a similar one."
tags:
  - git
alternate: ES/Visual-Studio-Code/20260503-Error-permisos-sandbox--VSCode-al-migrar-repos-Git/Error-permisos-repo-VS-Code
---
# Solved: VS Code sandbox permissions error when migrating Git repositories

If you are a developer and work with Visual Studio Code, it is likely that you have faced this problem or a similar one. Let me tell you my experience and how I solved it.

## The Problem

I recently migrated a Git repository to a new location on my system, keeping all the commits and the project's history. Everything seemed to work perfectly... until I tried to use my AI assistant integrated in VS Code.

Every time I made a query to the AI agent, I received this error message:

```
El intento de "[acción]" quedó bloqueado por permisos del sandbox para ese repo nuevo.
```

❌ **I could not:**

- Run automated tasks without having to constantly accept things to do
- Debug my code
- Access all the workspace features

## 🤔 Why does this happen?

Visual Studio Code implements a security feature called **Workspace Trust**. This feature protects your system by:

- Limiting code execution in untrusted folders
- Restricting extension access to the file system
- Preventing the automatic execution of tasks and scripts

**The problem:** When I migrated my repository to a new location, VS Code did not show me the initial dialog asking me if I trusted that folder. As a result, the new project opened in **"Restricted Mode"**, severely limiting its functionality.

## ✅ The Solution

### Step 1: Access the Workspace Trust settings

1. Open VS Code with your project
2. Press `Ctrl + Shift + P` (or `Cmd + Shift + P` on Mac)
3. Search and paste the following words there: **"Workspaces: Manage Workspace Trust"**
   - In Spanish this means: *"Espacios de trabajo: Administrar confianza del espacio de trabajo"*
   
![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtxnFI2Ilz2if59eeaa6NFRvCZHq0bl5juaVY3JdMJzFloiJ6_eb6EMLenPS4dAN0iZUabfqEF9slTfh_lmh0p5GCja-iYb4_oddsjSPTJmjkW-JSVtbFCDgkT7oZdW9xtBYS8uDE6Wpl5xEEg7uvMPZdHrOWJ6oWcLQHg1D28fWNhn7qYEcinhyphenhyphenmvFa8/s788/Ctr%20Shift%20P%20poner%20Workspaces%20Manage%20Workspace%20Trust.png)

### Step 2: Add your folder as trusted

Here is where the image I show you below comes in. When you access the Workspace Trust settings, you will see a screen like this:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjv-8AywTYx4amh0-k599ZKt8vX02Y6F16gJfo1e98JlnQ6WVae9-QTaF8Typ6Z6qloSRvvQJEvoBq3CJMevWC3aCAyEbVvduVlZSOunFrrZz4BJ_RFtnvWY8L8SS4Rp-aY4-0xs8qPCZSkBBDBijK4XMv89Tvsvo_NbSyiWu5bmiA5qlM0p-cwEaFpcGI/s1064/you%20trust%20this%20folder%20-%20Da%20clic%20en%20Add%20Folder.png =700x)

**Interface explanation:**

#### 📊 Top Panel - Trust Status

**Left Side (Green ✓) - When you TRUST the folder:**

- ✓ Tasks are allowed to run (Las tareas pueden ejecutarse)
- ✓ Debugging is enabled (La depuración está habilitada)
- ✓ All workspace settings are applied (Se aplican todas las configuraciones)
- ✓ All enabled extensions are activated (Todas las extensiones se activan)

**Right Side (Red ✗) - When you do NOT trust:**

- ✗ Tasks are not allowed to run
- ✗ Debugging is disabled
- ✗ 81 workspace settings are not applied
- ✗ 22 extensions are disabled or have limited functionality

#### 📁 Bottom Panel - Trusted Folders & Workspaces

This section shows **all the folders you have marked as trusted**:

```
Host      Path
Local     /home/wachin/Dev
Local     /home/wachin/Dev/dmidiplayer
```

In my case, I have two paths configured:

1. My general development folder (`/home/wachin/Dev`)
2. A specific project (`/home/wachin/Dev/dmidiplayer`)

**The "Add Folder" button** (pointed to by the red arrow) is the key: click on it and select your migrated project's folder to add it to the list of trusted folders.

### Step 3: Reload VS Code

After adding the folder:

1. Close and reopen VS Code, or
2. Press `Ctrl + Shift + P` and run: **"Developer: Reload Window"**
