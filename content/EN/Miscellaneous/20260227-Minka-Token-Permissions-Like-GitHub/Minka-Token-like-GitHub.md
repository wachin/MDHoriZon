---
description: "So you can also do it on Minka, the National Public Software Repository of Ecuador."
tags:
  - git
  - github
  - gitlab
  - token
alternate: ES/Varios/20260227-Minka-permisos-Token-como-Github/Minka-Token-como-en-Github
---
# How to use Minka (National Public Software Repository) just like GitHub

![](images/Portada.webp)

If you already know how to use **GitHub** to do:

```bash
git clone
git pull
git push
```

Then you can also do it on **Minka**, the National Public Software Repository of Ecuador.

Minka is a platform driven by the Ecuadorian State to promote the development of free software in the country.

---

# What is Minka?

Minka is a collaborative web platform for the development of free software projects that:

* Offers source code repositories
* Allows versioning with Git
* Includes discussion forums
* Encourages open development

It is aimed at:

* Independent developers
* Students
* Public officials
* Free software enthusiasts
* Any citizen interested in technological innovation

Official website:
[https://www.minka.gob.ec](https://www.minka.gob.ec)

---

# 1. What is a Token in Minka (GitLab) and GitHub?

A **Personal Access Token (PAT)** is a key that allows us to authenticate without using the password directly.

It is used when we work with Git over HTTPS.

With a token we can:

* Clone repositories
* Pull
* Push
* Automate tasks
* Use the API

---

## 🔎 Translation of Minka Scopes

Below, I translate and explain the permissions (scopes) available in Minka:

---

### 🔹 `api`

**Official translation:**

Grants complete read and write access to the API, including all groups and projects, the container registry and the package registry.

**Simple explanation:**

This is the broadest permission.
It allows you to manage practically everything through the API.

⚠ It is not necessary to do `git clone`, `pull` or `push`.

---

### 🔹 `read_api`

**Official translation:**

Grants read-only access to the API, including all groups and projects, the container registry and the package registry.

**Simple explanation:**

It allows you to query information through the API, but not modify it.

It is not necessary for normal Git work.

---

### 🔹 `read_user`

**Official translation:**

Grants read-only access to the authenticated user's profile through the API `/user` endpoint, including username, public email and full name. It also allows access to read-only endpoints under `/users`.

**Simple explanation:**

It allows applications to query your basic profile information.

It is not necessary for `clone`, `pull` or `push`.

---

### 🔹 `read_repository`

**Official translation:**

Grants read-only access to repositories in private projects using Git-over-HTTP or the repository files API.

**Simple explanation:**

It allows you to:

* Clone private repos
* Do `git pull`
* Read repository files

This one is necessary.

---

### 🔹 `write_repository`

**Official translation:**

Grants read and write access to repositories in private projects using Git-over-HTTP (not through the API).

**Simple explanation:**

It allows you to:

* Do `git push`
* Upload changes to the repository
* Create branches and commits

It is also necessary for normal Git work.

---

## Why use tokens?

Because:

* GitHub and GitLab no longer allow using a password over HTTPS.
* They are more secure.
* They let you control exactly which permissions we grant.

---

# 2. Token permissions on GitHub

On GitHub there is the permission:

```
repo   Full control of private repositories
```

This allows you to:

* Read and write in private repositories
* Work with public repos
* Manage content through Git

In practice, it is the permission needed to work normally with Git.

---

# 3. Token permissions on Minka (current Scopes)

Minka runs on GitLab.
The available scopes are:

* api
* read_api
* read_user
* read_repository
* write_repository

---

## What do the most important ones for Git mean?

* **read_repository** → Allows cloning and reading private repos.
* **write_repository** → Allows pushing.
* **api** → Gives full access to the API (very broad).

---

# 4. Which scopes to choose to do the same as `repo` on GitHub?

If you only want to do:

```bash
git clone
git pull
git push
```

Then you should check only:

✔ read_repository
✔ write_repository

That is enough.

---

## When to use `api`?

Only if:

* You are going to use the REST API.
* You are going to automate project administration.
* Some external tool requires it.

For normal Git use, **it is not necessary**.

---

# 5. Steps to create the token on Minka

## Step 1: Log in

Go to:

[https://www.minka.gob.ec/users/sign_in](https://www.minka.gob.ec/users/sign_in)

And log in with your account.

---

## Step 2: Go to your profile

1. Click your avatar on the right.
2. Select **Preferences** on the left.
3. Go to **Access Tokens**.

---

## Step 3: Create the token

Fill in:

* **Name** (example: `git-pc-personal`)
* **Expiration date** (recommended)
* **Scopes**:

✔ read_repository
✔ write_repository

---

## Step 4: Create the token

Click create.

---

## Step 5: Save it

⚠ The token is shown only once.
Save it in a safe place.

---

# 6. How to use the Token

When Git asks you for a password:

* Username → your username
* Password → paste the token

---

# Recommended method: Credential helper

Configure:

```bash
git config --global credential.helper store
```

Then do a `git push` and enter the token when prompted.

⚠ This saves it in plain text in `~/.git-credentials`.
Do not use on shared computers.

---

# NOT recommended method: Include the token in the URL

```bash
git remote set-url origin https://usuario:token@minka.gob.ec/namespace/repositorio.git
```

⚠ This saves the token in `.git/config`.
It is not advisable for security reasons.

---

# 7. What to do when the token expires?

1. Create a new one.
2. Replace it wherever you saved it.
3. Keep working normally:

```bash
git add .
git commit -m "mensaje"
git push
```

---

# Note about other scopes

Minka includes other scopes such as `read_api` and `read_user`.

To work normally with Git, they are not necessary.

Always apply the principle of **least privilege**.

---

God bless you

---

# Official references

National Public Software Repository
[https://www.minka.gob.ec](https://www.minka.gob.ec)

Official Minka presentation (IEPI)
[https://www.derechosintelectuales.gob.ec/el-iepi-presento-minka-una-plataforma-para-el-software-libre/](https://www.derechosintelectuales.gob.ec/el-iepi-presento-minka-una-plataforma-para-el-software-libre/)

---
