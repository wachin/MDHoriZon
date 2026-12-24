---
description: "Because GitHub has discontinued support for password authentication, using a Personal Access Token (PAT) has become a…"
tags:
  - linux
  - git
  - github
  - token
alternate: ES/git/20201227-Hacer-que-git-no-pregunte-por-el-Token/Git-no-ask-Token
---

# Make git not ask for the Classic token in the credential store

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNODlD4HP74R1QYo43v4UXK7fYm9TlpXA8yVk7KeD4PKMmTMAhrI4VUDKMmdM2fvPt0lTWuNjArZ6CCPuZLUPx7vgcz-wXg0XUQ1Q54GszfIHMJpHVBYT0Ew-2ymKDi0q-Whr8Ak8tbhyUD8s35uHnGlvr6X0B7cI7QUtK8fzLho0hEGNNKndBWRrCwsI/s1536/Portada.jpg)

Because GitHub has discontinued support for password authentication, using a Personal Access Token (PAT) has become a mandatory requirement to perform remote operations (such as push or pull) securely.

However, since these tokens are long, complex text strings, typing them manually on every interaction with the repository is tedious and inefficient. The goal of this guide is to show you how to configure the Git credential helper so that it stores them permanently. By following these steps, you will get Git to remember your token automatically, optimizing your workflow and avoiding repetitive login requests.

## CREATE AND USE A TOKEN AS A PASSWORD *(If you already have the token, skip this step)*

Go to the following address (it is also there in the GitHub options):

[https://github.com/settings/](https://github.com/settings/)

There click on:

* Developer Settings
* Personal Access Token
* Tokens (classic)
* Generate New Token (Classic)

Or also directly at the address:

[https://github.com/settings/tokens](https://github.com/settings/tokens)

There in **"Note"** put some descriptive name  
(e.g.: `mi-laptop`, `git-windows`, `servidor`)

In **"Expiration"** select an expiration time (GitHub advises setting an expiration time: [https://bit.ly/3BrIvA9](https://bit.ly/3BrIvA9)).
For this reason, when it expires you will have to create another Token and change it manually in the repository you cloned (explanations below).

There in **"Select scopes"** check **"repo"** (but if you need any other permission, check it) and at the end of the page click on **"Generate token"**.

### 🔐 Save the Token

> ⚠️ **VERY IMPORTANT:**  
> The token is only shown once.

👉 Copy it immediately and save it in:

-   A password manager
-   A secure file

---

## IDENTIFY YOURSELF IN GIT

For this to work you must identify yourself in Git so it knows who you are.
If you already did, skip this step.

Run the following commands (you can do it one by one) in the following order:

```bash
git config --global user.name "suusuario"

git config --global user.email su.correo@gmail.com

git config --global credential.helper store
```

👉 Change the data in the first two lines to your own.

**Tip on Windows.-** To avoid errors when copying these lines on Windows (see [my entry](https://washingtonindacochea.blogspot.com/2025/09/instalar-git-en-windows-para-usar-un-repositorio-de-linux.html) on how to install git on Windows), I recommend using **PowerShell**. If you use Git Bash, make sure to copy correctly without extra spaces, because otherwise it will give you errors as shown in the following image:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhx71ToTAtBe0ItGuinBreBZ9m2nODKERYDi-590yY9pfqfKSMfl2P2zIt9pNNC6hXUB3qNNr7ZSQEJDXXvzbh9aB3RwRvCLU6ySnIs_a_bx4EHlNiWlOFhk-1CidMm2u9cM5oG2QxP7hnxjnteUnPOHcUsXasRZ7O-ZskbVc-r3FpvHRwu4WZq9tmoyRk/s516/20251224-085701%20clonando%20en%20Git%20Bash,%20ejemplos.png)

---

Then, in a repository of yours (for example one of mine):

```bash
git clone https://github.com/wachin/Cancionero
```

Modify some file and run:

```bash
git add .
git commit -m update
git push
```

When it asks you for:

* **Username** → your username
* **Password** → your Token

On Linux, hidden in HOME, the file will be created:

```
.git-credentials
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNjckfJvuQ3EOuwbpyAr2sERfiGh-EijsRYm6k2w-kCBW7Gu0He2axd7G1aFxU5Uw1l7602mqc2azdyCelgYELlwRv7DM0rSMLRijsW_lEcx_QY_s0Hw1WRxo7u1XK9kiTX8hRfMWvkBc/s16000-rw/20201227-135557.png)

It will contain the Token, and afterwards it will not ask you for it again.

---

## Created data

On Linux the file will have been created:

```
~/.gitconfig
```

With content like:

```ini
[user]
    name = suusuario
    email = su.correo@gmail.com

[credential]
    helper = store
```
---

## Edit or update data manually on Linux

Example token:

```
ghp_jfg1o7OLxV6KgYjUiKoDeFgHtHyO8sy56kgfW
```

If you want to modify it manually without using commands on Linux you can do it like this:

- On Linux show hidden files (Ctrl + H)
- Edit with an editor like Gedit

Open configuration:

```bash
gedit ~/.gitconfig
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjbIlS_ODjoLNNEDaZx_NtUXxXUaIyX-VtRBhr_Hk67ez2bFfU1t2qmG0j-Ija_unGK_VaCV6TTQVh9gp8JGiKQoyREpWxLYorReahllJT3pJrkvJnPn8fTjlu-TEIQjh-wFM0SWh67CE8/s722/20201229-174736.png)

Edit credentials:

```bash
gedit ~/.git-credentials
```

It should look like this:

```text
https://usuario:ghp_jfg1o7OLxV6KgYjUiKoDeFgHtHyO8sy56kgfW@github.com
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiOqZYJyYyu3Lf-6oLm772VFxOFlKuBOfSx1Cd4PvnN2QfkDCyyVpmpPrhcBFpLnozW1hVvvbPui7NBQdpx5vNXsBGjiasD9vXK6tFAhi2F5wueJAddwEDyDO2PdE8OTTxPC-QLSy0KlMg/s736/20201229-175052.png)

👉 Replace:

* `usuario` with your username
* `token` with the new token

---

**God bless you**

---

## REFERENCES

Git - Config Username & Password - Store Credentials - ShellHacks
[https://www.shellhacks.com/git-config-username-password-store-credentials/](https://www.shellhacks.com/git-config-username-password-store-credentials/)
