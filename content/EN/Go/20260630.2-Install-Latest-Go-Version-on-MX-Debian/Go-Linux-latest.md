---
description: "One of the limitations of MX Linux 23, being based on Debian 12 Stable, is that the packages included in its repositories do not always contain the…"
tags:
  - debian
  - mx-linux
  - linux
  - apt
alternate: ES/Go/20260630.2-instalar-última-versión-de-Go-en-MX-Debian/Go-Linux-latest
---
# How to install the latest version of Go (Golang) on MX Linux 23 (Debian 12)

![](images/Portada.webp)

One of the limitations of **MX Linux 23**, being based on **Debian 12 Stable**, is that the packages included in its repositories do not always contain the most recent versions of some programming languages.

For example, at the time of writing this article, the official package available through APT installs **Go 1.19.8** (I had installed it with `sudo apt install golang`), while many current projects require **Go 1.22 or higher**.

Fortunately, the Go team itself recommends installing the official version by downloading it directly from its website.

In this tutorial we will see how to do it.

---

# 1. Check the installed version

First we open a terminal and run:

```bash
go version
```

If Go was installed from the Debian repositories, we will probably see something like:

```text
go version go1.19.8 linux/amd64
```

---

# 2. Remove the version installed through APT

It is not mandatory, but it is advisable to avoid conflicts.

```bash
sudo apt remove golang-go golang
sudo apt autoremove
```

# 3. Download the latest official version

Visit the official page:

[https://go.dev/dl/](https://go.dev/dl/)

Download the version corresponding to your architecture.

For 64-bit (AMD64) machines it will normally be a file similar to:

```
go1.26.4.linux-amd64.tar.gz
```

The version will change over time, so always download the most recent one.

---

# 4. Remove a previous installation

If you previously installed Go manually, delete the previous folder:

```bash
sudo rm -rf /usr/local/go
```

---

# 5. Install Go

Go to the folder where you downloaded the file.

For example:

```bash
cd ~/Descargas
```

Check the file name:

```bash
ls
```

You will get something similar to:

```text
go1.26.4.linux-amd64.tar.gz
```

Now install Go.

You can type the full name:

```bash
sudo tar -C /usr/local -xzf go1.26.4.linux-amd64.tar.gz
```

Or, as I did, take advantage of shell wildcards so you don't have to type the full version:

```bash
sudo tar -C /usr/local -xzf go1.*.*.linux-amd64.tar.gz
```

This method is very practical because there is no need to modify the command every time a new version of Go appears.

---

# 6. Configure the environment variables

Edit your file (use Gedit, which is easier to use: `sudo apt install gedit`):

```bash
gedit ~/.profile
```

Add the following lines at the end:

```bash
export PATH=$PATH:/usr/local/go/bin
```

Save the file.

---

# 7. Apply the changes

Without logging out you can run:

```bash
source ~/.profile
```

---

# 8. Verify the installation

Check that everything works correctly:

```bash
go version
```

You should get a result similar to:

```text
go version go1.26.4 linux/amd64
```

---

# How to update Go in the future?

When a new version appears you will only need to:

1. Download the new `.tar.gz` file.
2. Remove the previous installation:

```bash
sudo rm -rf /usr/local/go
```

3. Install the new version:

```bash
sudo tar -C /usr/local -xzf go1.*.*.linux-amd64.tar.gz
```

It will not be necessary to modify the `.profile` file again.

---

# REFERENCES

**The Go Programming Language**  
[https://go.dev/](https://go.dev/)

**Download and install - The Go Programming Language**  
[https://go.dev/doc/install](https://go.dev/doc/install)

**All Go Releases (Official Downloads)**  
[https://go.dev/dl/](https://go.dev/dl/)

**Go Documentation**  
[https://go.dev/doc/](https://go.dev/doc/)

**Go Command Documentation (cmd/go)**  
[https://pkg.go.dev/cmd/go](https://pkg.go.dev/cmd/go)

**golang/go - Official Go Repository on GitHub**  
[https://github.com/golang/go](https://github.com/golang/go)

