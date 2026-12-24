---
description: "On GitHub, Personal Access Tokens (Classic) let you authenticate without needing to use your password, especially when you work with Git, APIs or…"
tags:
  - git
  - github
  - ssh
  - gpg
alternate: ES/git/20260325.1-Todos-los-permisos-GitHub-Tokens-2026/GitHub-Tokens
---

# All GitHub Token (Classic) permissions - 2026

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjguDoMty7MlakqW7iG_f90VEYDk8nh-QF9SE1yjAJeAcrriQ0wZD84sT2ZZzZ86ByRy3ctBrcxCrVPKmMFkzrjUbetGzl1gyGzRKGa3iKcHZo_yVlfW6Nm1lg7mOMDwUQXuSpMscGCSj3suh8Tj-W6ILgqp1_skOTjx7Ji0aJr2Yz4xMAVM2T9kufHhVE/s1536/Portada%20Tokens.jpg)

On GitHub, **Personal Access Tokens (Classic)** let you authenticate without needing to use your password, especially when you work with Git, APIs or automation.

However, when creating a token, GitHub presents us with a large number of **permissions (scopes)**, which can raise doubts:

👉 Which ones should I enable?  
👉 Which ones are dangerous?  
👉 Which ones do I really need to program?  

In this guide I explain **all the available permissions (updated to March 2026)**, including:

- Their original name in English  
- Their translation into Spanish  
- What each one is for in practice  

Also, at the end you will find recommendations based on real experience to choose the right permissions according to your use.

These are all the permissions that as of March 2026 appear when you go to create a new Token classic

## 🧠 What is a Personal Access Token?

A **Personal Access Token (PAT)** is a key that replaces your GitHub password when:

- You use Git from the terminal
- You work with scripts or automation
- You connect to the GitHub API

Example:

```bash
git clone https://github.com/usuario/repositorio.git
```

---

# 🔐 **Best practices**

- Always select ONLY the necessary permissions.  
- The fewer permissions your token has, the safer your system will be.  

---

# 🧾 GitHub Token (Classic) permissions – Table

|            Permission             |       Original name (English)       |           Translation            |                What is it for? (practical use)                |
| ------------------------------ | ------------------------------------ | ------------------------------- | ------------------------------------------------------------- |
| `repo`                         | Full control of private repositories | Full control of private repos | Full access to private repos (clone, push, delete, etc.) |
| `repo:status`                  | Access commit status                 | Commit status               | Read/update commit status (CI/CD)                     |
| `repo_deployment`              | Access deployment status             | Deployments                     | Control deploys (e.g.: GitHub Pages)                          |
| `public_repo`                  | Access public repositories           | Public repos                  | Full control ONLY on public repos                          |
| `repo:invite`                  | Access repository invitations        | Repo invitations           | Accept/review invitations                                  |
| `security_events`              | Read and write security events       | Security events            | Manage security alerts                                |
| `workflow`                     | Update GitHub Action workflows       | Workflows                       | Modify GitHub Actions                                      |
| `write:packages`               | Upload packages                      | Upload packages                  | Publish packages                                             |
| `read:packages`                | Download packages                    | Read packages                   | Download packages                                            |
| `delete:packages`              | Delete packages                      | Delete packages                 | Delete packages                                               |
| `admin:org`                    | Full control of orgs and teams       | Full organization control   | Full administration                                       |
| `write:org`                    | Read and write org membership        | Write in organization        | Manage members                                            |
| `read:org`                     | Read org membership                  | Read organization               | View members                                                  |
| `manage_runners:org`           | Manage org runners                   | Organization runners            | Manage runners                                           |
| `admin:public_key`             | Full control of public keys          | Public keys (admin)         | Full control SSH keys                                        |
| `write:public_key`             | Write public keys                    | Write public keys        | Add/modify keys                                       |
| `read:public_key`              | Read public keys                     | Read public keys            | View keys                                                    |
| `admin:repo_hook`              | Full control of repository hooks     | Repo hooks (admin)              | Full control webhooks                                        |
| `write:repo_hook`              | Write repository hooks               | Write hooks                  | Create/modify webhooks                                      |
| `read:repo_hook`               | Read repository hooks                | Read hooks                      | View webhooks                                                  |
| `admin:org_hook`               | Full control of organization hooks   | Organization hooks              | Manage org webhooks                                      |
| `gist`                         | Create gists                         | Create gists                     | Create snippets                                                |
| `notifications`                | Access notifications                 | Notifications                  | View notifications                                            |
| `user`                         | Update ALL user data                 | User (all)                  | Modify user data                                   |
| `read:user`                    | Read ALL user profile data           | Read profile                     | View profile                                                    |
| `user:email`                   | Access user email addresses          | Emails                         | Read emails                                                   |
| `user:follow`                  | Follow and unfollow users            | Follow users                 | Follow/unfollow                                        |
| `delete_repo`                  | Delete repositories                  | Delete repos                  | ⚠️ Delete repositories                                         |
| `write:discussion`             | Read and write discussions           | Write discussions            | Create/edit discussions                                      |
| `read:discussion`              | Read discussions                     | Read discussions                | View discussions                                               |
| `admin:enterprise`             | Full control of enterprises          | Enterprise (admin)                 | Full enterprise control                                      |
| `manage_runners:enterprise`    | Manage enterprise runners            | Enterprise runners              | Manage runners                                           |
| `manage_billing:enterprise`    | Manage enterprise billing            | Enterprise billing          | Manage payments                                               |
| `read:enterprise`              | Read enterprise profile              | Read enterprise                 | View data                                                     |
| `scim:enterprise`              | SCIM provisioning                    | SCIM                            | Automatic user management                                   |
| `audit_log`                    | Full control of audit log            | Logs (admin)                    | Full audit access                                        |
| `read:audit_log`               | Read audit log                       | Read logs                       | View audit                                                 |
| `codespace`                    | Full control of codespaces           | Codespaces                      | Full control                                                 |
| `codespace:secrets`            | Manage codespace secrets             | Codespaces secrets              | Manage variables                                           |
| `copilot`                      | Full control of Copilot              | Copilot                         | Manage Copilot                                           |
| `manage_billing:copilot`       | Manage Copilot billing               | Copilot billing             | Manage licenses                                           |
| `write:network_configurations` | Write network configurations         | Network config                      | Configure network                                                |
| `read:network_configurations`  | Read network configurations          | Read network                        | View configuration                                             |
| `project`                      | Full control of projects             | Projects                       | Full control                                                 |
| `read:project`                 | Read projects                        | Read projects                  | View projects                                                 |
| `admin:gpg_key`                | Full control of GPG keys             | GPG admin                       | Full control                                                 |
| `write:gpg_key`                | Write GPG keys                       | Write GPG                    | Add keys                                                 |
| `read:gpg_key`                 | Read GPG keys                        | Read GPG                        | View keys                                                    |
| `admin:ssh_signing_key`        | Full control SSH signing keys        | SSH signing admin               | Full control                                                 |
| `write:ssh_signing_key`        | Write SSH signing keys               | Write SSH signing            | Add keys                                                 |
| `read:ssh_signing_key`         | Read SSH signing keys                | Read SSH signing                | View keys                                                    |
                                                 |

---

## ⚠️ Security

Never share your token publicly.

If you believe your token was exposed:

1. Revoke it immediately
2. Generate a new one
3. Use only the necessary permissions

GitHub will NOT always notify you if someone uses your token.

---

## ✅ Minimum recommended token (depending on use)

### 🧑‍💻 For basic use with Git
- `repo` or `public_repo`

### 🤖 For scripts / automation

- `read:user`
- `user:email`
- `repo:status`

### 🚀 For CI/CD (GitHub Actions)

- `workflow`
- `repo`

👉 Avoid checking everything by default.

---

## 🧠 Practical recommendation (in my case 👨‍💻)

Since I make programs, these are the **most useful for me personally**, you should check the ones you need:

### 🔹 Basic (almost always necessary)

* `repo` → if you work with private repos
* `public_repo` → if you only use public repos
* `read:user` → for basic authentication
* `user:email` → if you need the email

---

### 🔹 For modern development

* `workflow` → if you use GitHub Actions
* `write:packages` → if you publish packages
* `read:packages` → if you consume packages

---

### 🔹 For automation / scripts

* `repo:status`
* `notifications`
* `gist`

---

### ⚠️ DANGEROUS (use with care)

* `delete_repo`
* `admin:org`
* `admin:enterprise`
* `audit_log`

---
