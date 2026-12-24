---
description: "So you can use FreeBuff as an AppImage on Linux:"
tags:
  - appimage
  - debian
  - ubuntu
  - linux
alternate: ES/Inteligencia-Artificial/FreeBuff/20260808-FreeBuff-AppImage-paquetes-Linux-necesarios/Freebuff-AppImage
---
# Freebuff AppImage essential Linux packages to make it work

![](images/Designer.webp)

So you can use FreeBuff as an AppImage on Linux:

[https://freebuff.com/](https://freebuff.com/)

it is a good idea to have a good set of development tools installed. This not only improves the experience with Freebuff, but also leaves the system ready for any coding project.

## First: libfuse2 (required for AppImage)

If you download Freebuff as an AppImage, you need `libfuse2` for it to run. Without this, the AppImage simply will not start:

```bash
sudo apt update && sudo apt install -y libfuse2
```

> **Note:** On newer Debian/Ubuntu-based distributions, FUSE 3 comes by default, but AppImages need FUSE 2. That is why it has to be installed explicitly.

> **Note 2**: For the CLI version I made a tutorial [here](https://facilitarelsoftwarelibre.blogspot.com/2026/08/como-instalar-freebuff-en-mx-linux-debian-y-derivados.html).

## Essential packages

These are the ones you really need. Copy and paste:

```bash
sudo apt update && sudo apt install -y \
  git \
  git-lfs \
  gh \
  python3 \
  python3-pip \
  python3-venv \
  python3-dev \
  build-essential \
  ripgrep \
  fd-find \
  jq \
  tree \
  bat \
  curl \
  wget \
  vim \
  nano \
  htop \
  btop \
  tmux \
  less \
  unzip \
  zip \
  tar \
  xz-utils \
  zstd \
  diffutils \
  parallel \
  rsync \
  file
```

### What is each group for?

#### Git and GitHub

| Package | Purpose |
| --- | --- |
| `git`, `git-lfs` | Version control and large files |
| `gh` | GitHub CLI — create PRs, issues, manage repos from the terminal |

#### Python and compilation

| Package | Purpose |
| --- | --- |
| `python3`, `python3-pip`, `python3-venv` | Run and install Python packages |
| `python3-dev`, `build-essential` | Compile native extensions (needed for many pip packages) |

#### Code search and analysis

| Package | Purpose |
| --- | --- |
| `ripgrep` | Ultra-fast code search — Freebuff uses it internally |
| `fd-find` | More intuitive alternative to `find` |
| `jq` | Process JSON from the terminal |
| `bat` | `cat` with syntax highlighting |
| `tree` | Display the directory structure |

#### Network

| Package | Purpose |
| --- | --- |
| `curl`, `wget` | Downloads and HTTP requests |

#### Terminal and editing

| Package | Purpose |
| --- | --- |
| `vim`, `nano` | Quick file editing |
| `tmux` | Persistent terminal sessions |
| `htop`, `btop` | System resource monitoring |
| `less` | Read long files without flooding the terminal |

#### Compression

| Package | Purpose |
| --- | --- |
| `unzip`, `zip` | ZIP format |
| `tar`, `xz-utils`, `zstd` | TAR, XZ and Zstandard |

#### General utilities

| Package | Purpose |
| --- | --- |
| `diffutils` | Compare files |
| `parallel` | Run tasks in parallel from the CLI |
| `rsync` | Synchronize files efficiently |
| `file` | Identify the type of a file |

## Optional packages

Depending on your workflow, these can also be useful:

```bash
sudo apt install -y \
  git-flow \
  gitk \
  tig \
  silversearcher-ag \
  universal-ctags \
  httpie \
  screen \
  pandoc \
  cppcheck
```

- **git-flow, gitk, tig** — for those who follow the git-flow workflow or want to visualize history.
- **silversearcher-ag** — another code search option (redundant with ripgrep, but some people like it).
- **universal-ctags** — navigation through code definitions.
- **httpie** — more readable HTTP requests than curl.
- **screen** — alternative to tmux (use one or the other).
- **pandoc** — conversion between document formats.
- **cppcheck** — only if you program in C/C++.

## Packages you probably do not need

Unless you do something very specific, you can omit:

- **Debian packaging:** `dpkg-dev`, `debhelper`, `devscripts`, `fakeroot`, `lintian`
- **SquashFS/FUSE:** `squashfs-tools`, `squashfuse`, `fuse3`
- **Binary analysis:** `binutils`, `elfutils`, `strace`, `ltrace`, `patchelf`
- **Advanced networking:** `socat`, `ncat`, `net-tools`

Do not install them just in case — they hide space and complexity you do not need.

## Summary

The minimum installation for a complete experience with Freebuff on Linux is:

```bash
sudo apt update && sudo apt install -y libfuse2 git git-lfs gh \
  python3 python3-pip python3-venv python3-dev build-essential \
  ripgrep fd-find jq tree bat curl wget vim nano htop btop tmux \
  less unzip zip tar xz-utils zstd diffutils parallel rsync file
```

This leaves your system ready for development with Freebuff. You install the rest on demand when you need it.
