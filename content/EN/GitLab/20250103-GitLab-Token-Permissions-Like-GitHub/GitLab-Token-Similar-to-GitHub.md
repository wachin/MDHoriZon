---
description: "This tutorial will help you understand how to create a personal access token in GitLab with permissions equivalent to GitHub's repo permission, especially…"
tags:
  - git
  - github
  - gitlab
  - token
alternate: ES/GitLab/20250103-Token-GitLab-permisos-como-en-GitHub/Gitlab-Token-similar-a-GitHub
---

# How to create a token in GitLab with permissions similar to GitHub's

![](images/Token-Gitlab-como-Github.webp)

This tutorial will help you understand how to create a **personal access token in GitLab** with permissions equivalent to the **repo** permission on GitHub, especially for working with private and public repositories through Git (HTTPS).

---

## 1. What is a Token in GitLab and GitHub?

A **Personal Access Token (PAT)** is a key that allows you to authenticate on GitLab or GitHub without using your password directly.

With a token you can:

- Do `git clone`
- Do `git pull`
- Do `git push`
- Access the API
- Automate processes

### Why use tokens?

GitHub and GitLab no longer allow password authentication when using HTTPS.  
The token replaces the password in a safer and more controlled way.

---

## 2. Token permissions on GitHub

On GitHub, when creating a **classic token**, there is a permission called:

```
repo   Full control of private repositories
```

This permission allows:

- Full access to private repositories
- Access to public repositories
- Modify content
- Manage related statuses and events

In practice, `repo` allows working completely with Git over HTTPS.

---

## 3. Token permissions on GitLab (current Scopes)

On GitLab, permissions are divided into **scopes**.  
Currently there are, among others, the following:

```
read_user
read_repository
read_virtual_registry
read_registry
read_api
self_rotate
write_repository
write_virtual_registry
write_registry
api
ai_features
create_runner
manage_runner
k8s_proxy
```

### What do the most important ones for Git mean?

- **read_repository**  
  Allows read-only access to private repositories through Git-over-HTTP.

- **write_repository**  
  Allows read and write access to private repositories through Git-over-HTTP.

- **read_user**  
  Allows reading basic profile information through the API.

- **read_api**  
  Allows read-only access to the API.

- **api**  
  Allows complete read and write access to the entire GitLab API, including:
  - Projects
  - Groups
  - Container registry
  - Dependency proxy
  - Package registry

⚠ The `api` scope is very broad and is normally not necessary for working with Git.

---

## 4. Which scopes to choose to do the same as `repo` on GitHub?

If on GitHub you use `repo` only for:

- `git clone`
- `git pull`
- `git push`

On GitLab you must apply the **principle of least privilege**.

Select only:

✔ `read_repository`  
✔ `write_repository`

That is enough to work with private and public repositories over HTTPS.

---

### When to use `api`?

Only if:

- You are going to use the GitLab REST API
- An external tool explicitly requires it
- You are going to automate project or group administration

Otherwise, it is not advisable to check it.

---

### Do I need to check `read_user`?

No.

`read_user` only allows reading basic profile information through the API.  
To work with Git normally it is not necessary.

---

## 5. Steps to create the token on GitLab

### Step 1: Log in

Go to:

[https://gitlab.com/](https://gitlab.com/)

And log in.

---

### Step 2: Go to your profile

1. Click your avatar (upper right corner).
2. Select **Preferences**.
3. In the left sidebar menu select **Personal  access tokens**.

---

### Step 3: Create the token

Fill in:

- **Name**: Example `token-repositorios`
- **Expiration date** (recommended)
- **Scopes**:

For normal use with Git:

✔ read_repository  
✔ write_repository  

(Do not check `api` unless you really need it)

---

### Step 4: Create the token

Click on:

Create personal access token

---

### Step 5: Save it

⚠ GitLab will show the token only once.  
Save it in a safe place.

You will not be able to see it again.

---

## 6. How to use the Token

When Git asks for a password:

- Username → your normal username
- Password → paste the token

---

## Recommended method: Credential helper

Configure:

```bash
git config --global credential.helper store
```

Then do:

```bash
git push
```

Git will store the credentials in:

```
~/.git-credentials
```

⚠ This file saves the token in plain text.  
It is not advisable on shared computers.

---

## NOT recommended method: Include the token in the URL

```
git remote set-url origin [https://usuario:token@gitlab.com/namespace/repositorio.git](https://usuario:token@gitlab.com/namespace/repositorio.git)
```

⚠ This saves the token in plain text inside:

```
.git/config
```

It is not advisable for security reasons.

---

## 7. What to do when the token expires?

1. Create a new one.
2. Replace it in:
   - The credential helper
   - The `~/.git-credentials` file
   - Or the remote URL (if you configured it that way)

After that you can continue working normally:

```bash
git add .
git commit -m "mensaje"
git push
```

---

## Note about other scopes

GitLab includes other scopes such as:

- `read_registry`
- `write_registry`
- `ai_features`
- `create_runner`
- `manage_runner`
- `k8s_proxy`
- `self_rotate`

These are related to:

- Container Registry
- Runners
- Kubernetes
- AI features
- Automatic token rotation

To work normally with repositories using Git, they are not necessary.

---

## Official references

GitHub Docs – Personal Access Tokens  
[https://docs.github.com/en/github/authenticating-to-github/creating-a-personal-access-token](https://docs.github.com/en/github/authenticating-to-github/creating-a-personal-access-token)  

GitLab Docs – Personal Access Tokens  
[https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html](https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html)  

GitLab Docs – Scopes  
[https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html#scopes](https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html#scopes)
