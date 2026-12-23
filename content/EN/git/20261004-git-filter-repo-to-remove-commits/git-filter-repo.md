---
description: "You accidentally uploaded heavy binaries, video files, datasets, or any large file to your Git repository. Now:"
tags:
  - debian
  - ubuntu
  - apt
  - python
alternate: ES/git/20261004-git-filter-repo-para-eliminar-commits/git-filter-repo
---
# How to clean large files from Git history with `git-filter-repo`

![](images/Portada.webp)

## The problem

You accidentally uploaded `node_modules/`, heavy binaries, video files, datasets, or any large file to your Git repository. Now:

- The repo weighs hundreds of MB (or GB)
- `git clone` takes forever
- GitHub warns you: `GH001: Large files detected`
- `git push` is extremely slow

Deleting the files in a new commit **is not enough**: they remain in the history and keep taking up space.

---

## The solution: `git-filter-repo`

`git-filter-repo` is a modern, fast tool written in Python to **rewrite Git history** by removing files, folders, or patterns from **every commit, forever**.

### Why not `git filter-branch` or BFG

| Tool | Status | Speed | Ease |
|-------------|--------|-----------|-----------|
| `git filter-branch` | **Deprecated** (slow, error-prone) | Slow | Difficult |
| BFG Repo-Cleaner | Works, but requires Java | Fast | Medium |
| **`git-filter-repo`** | **Recommended by Git** | **Very fast** | **Simple** |

---

## Installation on Debian / Ubuntu / derivatives

```bash
sudo apt update && sudo apt install git-filter-repo
```

> Check: `git filter-repo --version` → it should show something like `2.38.0` or higher.

---

## Realistic example: the "AI-Powered-Electronics-Design-Platform" case

Imagine this scenario (based on a real case):

> You are developing an open-source AI-powered electronics design platform. You have a subproject in `converter/` that uses **Bun** (a JavaScript runtime). When installing dependencies, `converter/node_modules/` is created with **16,000+ files and ~160 MB** (including `bun` binaries of 70+ MB each).

You ran `git add .` + `git commit` + `git push` without realizing. Now the remote repo weighs 160 MB extra.

### Repository structure (simplified)

```
AI-Powered-Electronics-Design-Platform/
├── README.md
├── LICENSE
├── AGENTS.md
├── ROADMAP.md
├── converter/              # TypeScript/Bun subproject
│   ├── package.json
│   ├── converter_circuit_json_to_kicad.tsx
│   └── node_modules/       # ← 160 MB of junk (binaries, zips, fonts)
│       ├── bun/
│       ├── zod/
│       ├── react/
│       └── ... 16,000 more files
├── unified_pipeline.py
├── poc_*.py
└── research/
```

---

## Step by step: remove `converter/node_modules/` from the ENTIRE history

### 1. Make a backup (just in case)

```bash
cd /ruta/a/tu/repo
git clone --mirror https://github.com/tu-usuario/tu-repo.git backup-mirror
# O simplemente copia la carpeta: cp -r mi-repo mi-repo-backup
```

### 2. Run `git-filter-repo`

```bash
cd mi-repo
git filter-repo --path converter/node_modules --invert-paths --force
```

**What each option does:**

| Option | Meaning |
|--------|-------------|
| `--path converter/node_modules` | The path to remove (relative to the repo root) |
| `--invert-paths` | **Inverts**: "delete EVERYTHING **except** this" → in practice, deletes **only** that path |
| `--force` | Allows running on a repo that is not a fresh clone (your case) |

### 3. Re-add the remote (filter-repo removes it for safety)

```bash
git remote add origin https://github.com/tu-usuario/tu-repo.git
```

### 4. Force push to the remote

```bash
git push --force --all
git push --force --tags   # if you have tags
```

> ⚠️ **`--force` rewrites public history.** If other people collaborate, **let them know beforehand** so they clone again.

---

## Verification

```bash
# 1. Confirm that it no longer exists in any commit
git log --all --full-history -- converter/node_modules
# → It should be empty (no results)

# 2. Local repo size
du -sh .git
# → It should be drastically smaller

# 3. Clone again into another folder to test
cd /tmp && git clone https://github.com/tu-usuario/tu-repo.git test-clone
du -sh test-clone
# → Fast clone, without node_modules in the history
```

---

## Other useful cases

### Remove several patterns at once

```bash
git filter-repo \
  --path node_modules \
  --path "*.log" \
  --path "*.mp4" \
  --path "data/large_dataset.csv" \
  --invert-paths --force
```

### Remove files by size (e.g., > 10 MB)

```bash
git filter-repo --strip-blobs-bigger-than 10M --force
```

### Rename a folder throughout the entire history

```bash
git filter-repo --path-rename old-name:new-name --force
```

### Remove accidental credentials/secrets

```bash
git filter-repo --replace-text <(echo "PASSWORD===***REDACTED***") --force
```

---

## Best practices

1. **Always use `.gitignore`** before starting:
   ```gitignore
   node_modules/
   *.log
   *.mp4
   .venv/
   dist/
   build/
   ```

2. **Review before pushing**:
   ```bash
   git status
   git diff --cached   # what am I going to commit?
   ```

3. **If you already uploaded secrets (API keys, passwords)**: 
   - Rotate them **immediately** (change the key at the provider)
   - Then clean the history with `git-filter-repo --replace-text`

4. **In teams**: agree on a `pre-commit` hook that rejects large files:
   ```bash
   # .git/hooks/pre-commit
   #!/bin/sh
   max_size=5M
   git diff --cached --name-only | xargs -I{} find {} -size +${max_size} -exec echo "Archivo muy grande: {}" \; -exec exit 1 \;
   ```

---

## References

- [git-filter-repo manual](https://github.com/newren/git-filter-repo)
- [GitHub: Removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
- [Git Blog: filter-repo vs filter-branch](https://git-scm.com/docs/git-filter-branch#_warning)

---

## Quick summary (cheatsheet)

```bash
# 1. Install (Debian/Ubuntu)
sudo apt install git-filter-repo

# 2. Remove folder from the entire history
git filter-repo --path ruta/a/borrar --invert-paths --force

# 3. Re-add remote and force push
git remote add origin https://github.com/user/repo.git
git push --force --all
git push --force --tags
```

---

*Did something similar happen to you? Did you use another tool? Tell me in the comments*
