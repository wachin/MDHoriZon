---
description: "Marksman is an LSP server for Markdown with wiki-links support, ideal for Zettelkasten and note-taking."
tags:
  - linux
  - python
  - github
  - markdown
alternate: ES/LSP-Server/20260910-Marksman-LSP-Server/marksman-lsp-server
---
# Install Marksman LSP (precompiled binary, without .NET SDK)

![](images/Portada.webp)

Marksman is an LSP server for Markdown with wiki-links support, ideal for
Zettelkasten and note-taking. Its releases include self-contained binaries
that **do not require** having the .NET SDK or runtime installed.

# Requirement

You need to have the LSP Client installed

**Enable automatic formatting or autocompletion with LSP Client or LSP Server (python3-pylsp) in Kate ("Symbol Outline" python and other languages)**  
[https://facilitarelsoftwarelibre.blogspot.com/2025/01/kate-habilitar-autocomplementado-con-python3-pylsp.html](https://facilitarelsoftwarelibre.blogspot.com/2025/01/kate-habilitar-autocomplementado-con-python3-pylsp.html)

then:

## 1. Download the binary

```bash
# Linux x86_64
curl -LO https://github.com/artempyanykh/marksman/releases/latest/download/marksman-linux-x64

# macOS ARM (Apple Silicon)
curl -LO https://github.com/artempyanykh/marksman/releases/latest/download/marksman-osx-arm64

# macOS Intel
curl -LO https://github.com/artempyanykh/marksman/releases/latest/download/marksman-osx-x64
```

## 2. Make it executable

```bash
chmod +x marksman-linux-x64
```

## 3. Move it to `/usr/local/bin` (requires `sudo`)

```bash
sudo mv marksman-linux-x64 /usr/local/bin/marksman
```

`/usr/local/bin` is in the system PATH by default, so you do not need to
modify `~/.bashrc`. `sudo` is necessary because `/usr/local/bin` belongs to
`root` — it is the standard directory for manually installed binaries that should
be available to all users of the system.

## 4. Verify

```bash
marksman --version
```

## 5. Configure the editor (Kate)

Kate looks for the `marksman` binary in the PATH automatically — no additional
configuration required. If the warning message persists, restart Kate.

## Links

- Repository: https://github.com/artempyanykh/marksman
- Releases: https://github.com/artempyanykh/marksman/releases
