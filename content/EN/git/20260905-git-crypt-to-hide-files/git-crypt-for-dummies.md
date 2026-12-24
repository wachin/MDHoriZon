---
description: "Enemy number 1: Hackers who clone private repositories. Your secret weapon: git-crypt (free and open source!)"
tags:
  - debian
  - ubuntu
  - linux
  - apt
alternate: ES/git/20260905-git-crypt-para-esconder-archivos/git-crypt-para-dummies
---
# Git-Crypt for Dummies: How to Protect Your Sensitive Files on GitHub

![](images/Portada.webp)

> **Enemy number 1:** Hackers who clone private repositories.
> **Your secret weapon:** git-crypt (free and open source!)

---

## What is git-crypt?

git-crypt is a tool that **automatically encrypts** specific files inside your Git repository. When you upload them to GitHub, they are encrypted and **nobody can read them** even if they clone your repository. But **locally, you** see them as normal and you can work with them as always.

### What can it do?

- ✅ Encrypt specific files (ID card photos, passwords, documents)
- ✅ Modify files inside the encrypted folder
- ✅ Add new files to the encrypted folder
- ✅ Delete files from the encrypted folder
- ✅ Keep the files encrypted on GitHub (if someone hacks in, they only see encrypted garbage)
- ✅ Work normally on your local computer

---

## How Does It Work? (The Easy Explanation)

Imagine you have a treasure chest:

1. **At your house** (local computer): The chest is open, you can put in and take out whatever you want
2. **When you send it to GitHub**: The chest is closed with a padlock
3. **If someone steals the chest** (hacks GitHub): They only see the padlock, they cannot open it
4. **When you bring it back to your house**: The chest opens automatically with your key

---

## Installation (Step 1)

### On Linux (Ubuntu/Debian):

```bash
sudo apt install git-crypt
```

### On Mac:

```bash
brew install git-crypt
```

### On Windows:

1. Download git-crypt from: https://github.com/AGWA/git-crypt
2. Follow the installation instructions

---

## Configuration (Step 2)

### Step 2.1: Initialize git-crypt in your repository

Go to your repository folder and run:

```bash
cd /ruta/a/tu/repositorio
git-crypt init
```

This generates a **secret key** that is saved on your computer. **NEVER lose this key!**

### Step 2.2: Export your key (VERY IMPORTANT!)

```bash
git-crypt export-key /ruta/segura/git-crypt-key.key
```

**Why?** If you lose this key, **you will never be able to decrypt your files**. Save it on:
- A USB drive kept in a safe place
- An external hard drive
- A safe place in your house

**NEVER upload it to GitHub or any online service.**

### Step 2.3: Tell git-crypt which files to encrypt

Create or edit the `.gitattributes` file at the root of your repository:

```bash
# Create the .gitattributes file
nano .gitattributes
```

Add the following lines:

```
# Encrypt everything in the "sensitive/" folder
sensitive/** filter=git-crypt diff=git-crypt

# Encrypt specific files
*.password filter=git-crypt diff=git-crypt
cedula*.jpg filter=git-crypt diff=git-crypt
cedula*.png filter=git-crypt diff=git-crypt
documentos-secretos/** filter=git-crypt diff=git-crypt
```

**Explanation:**
- `sensitive/**` = Everything inside the "sensitive/" folder
- `*.password` = Any file ending in .password
- `cedula*.jpg` = ID card photos that start with "cedula"
- `documentos-secretos/**` = Everything inside "documentos-secretos/"

### Step 2.4: Confirm the configuration

```bash
git-crypt status
```

You should see something like:

```
    encrypted: sensitive/foto-cedula.jpg
    encrypted: sensitive/contraseñas.password
    encrypted: documentos-secretos/nota.pdf
```

---

## Daily Use (Step 3)

### Add new files

Simply create files normally:

```bash
# Create folder if it does not exist
mkdir -p sensitive

# Copy files to the folder
cp ~/fotos/cedula-2025.jpg sensitive/
cp ~/documentos/certificado.pdf sensitive/

# Add to git
git add sensitive/
git commit -m "Agrego cédula y certificado"
git push
```

**Done!** Files are encrypted automatically when committing.

### Modify existing files

Edit the files normally:

```bash
# Open a file to edit it
nano sensitive/nota-importante.txt

# Save changes
git add sensitive/
git commit -m "Actualizo nota importante"
git push
```

### Delete files

```bash
# Delete a file
git rm sensitive/archivo-viejo.jpg
git commit -m "Elimino archivo viejo"
git push
```

### See which files are encrypted

```bash
git-crypt status
```

---

## What Do They See on GitHub? (The Security Test)

When someone (including a hacker) clones your repository, **they CANNOT see your real files**. They only see:

```
ABBUX+G7b3K4gF9x2mN5pQ8rS1tU3vW6yZ0aB4cD7eF0gH2iJ5kL8mN1oP4qR7sT0
```

**Pure encrypted garbage.** Impossible to read without the key.

### Visual example:

**On your computer (local):**
```
sensitive/
├── foto-cedula.jpg        ← Real image
├── contraseñas.password   ← Readable text
└── certificado.pdf        ← Normal PDF
```

**On GitHub (what hackers see):**
```
sensitive/
├── foto-cedula.jpg        ← FfffKk9x2mN5pQ8r...
├── contraseñas.password   ← AaBbCc112233...
└── certificado.pdf        ← XxYyZz778899...
```

---

## Working on Multiple Computers

If you work on more than one computer, you need the key on both:

### On the second computer:

```bash
# Clone the repository
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo

# Decrypt with your key
git-crypt unlock /ruta/a/tu-llave/git-crypt-key.key
```

**Done!** Now you can view and modify the files normally.

---

## Sharing with Others (If You Need To)

If someone else needs access to the encrypted files:

```bash
# Export the key for that person
git-crypt export-key /ruta/para/compartir/git-crypt-key.key

# Send them the key through a secure channel (NOT by email)
# For example: USB in person, Signal, etc.
```

---

## Frequently Asked Questions (FAQ)

### Can I use git-crypt with private and public GitHub?

**Yes.** It works with both. For public repositories it is even more important because anyone can clone it.

### What happens if I lose the key?

**Disaster.** You will never be able to decrypt your files. That is why it is vital to export it and keep it in a safe place.

### Can I use git-crypt on existing repositories?

**Yes.** You only need to:
1. Run `git-crypt init`
2. Configure `.gitattributes`
3. Decrypt the existing files: `git-crypt unlock`
4. Commit the changes

### Does it work with Git LFS?

**Not directly.** If you use Git LFS for large files, you would need additional configuration. For ID card photos (< 100MB), you do not need LFS.

### Is it safe against hackers?

**Yes.** git-crypt uses AES-256, the same standard used by banks and governments. As long as you do not lose your key, your files are safe.

---

## Summary: Your Action Plan

1. **Install git-crypt** (`sudo apt install git-crypt`)
2. **Initialize** in your repository (`git-crypt init`)
3. **Export the key** and save it on a secure USB drive
4. **Create .gitattributes** with your files/folders to encrypt
5. **Work normally** (add, modify, delete files)
6. **Commit and push** (they are encrypted automatically)
7. **Sleep peacefully** knowing that if GitHub is hacked, they only see garbage

---

## ⚠️ Final Warning

git-crypt protects your files **on GitHub**, but do not forget to:

- **Protect your computer** with a password
- **Not lose the git-crypt key**
- **Not upload the key** to any online service
- **Use strong passwords** for your GitHub account
- **Enable 2FA** (two-factor authentication) on GitHub

---
