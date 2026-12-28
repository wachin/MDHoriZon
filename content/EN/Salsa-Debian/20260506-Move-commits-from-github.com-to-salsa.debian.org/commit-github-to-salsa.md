---
description: "I have the following problem, almost a year ago I created on salsa.debian.org the project:"
tags:
  - git
  - github
  - salsa debian
alternate: ES/Salsa-Debian/20260506-Pasar-commit-desde-github.com-a-salsa.debian.org/commit-githbu-a-salsa
---
# How to move commits from github.com to salsa.debian.org

![](images/Portada.webp)

I have the following problem, almost a year ago I created on salsa.debian.org the project:

https://salsa.debian.org/wachin/xinput-plus

and I was developing that program, then I copied it to a repository on github with the name:

https://github.com/wachin/xinput-plus

and I kept developing it there for a year, and now I want to move the commits from there on github to salsa.debian, I ask if it is possible?

and it is ready. I ask, can all the commits be moved from https://github.com/wachin/xinput-plus to https://salsa.debian.org/wachin/xinput-plus


Yes, it can be done perfectly. Since both are Git repositories, you simply change the remote or do a forced push. The entire commit history is preserved.

There are two scenarios:


---

## SOLUTION: Recommended method: Add Salsa as an additional remote

### Step 1: Clone your GitHub repository (if you don't have it locally | Skip if you already have it)

```bash
git clone https://github.com/wachin/xinput-plus.git
cd xinput-plus
```

### Step 2: Add Salsa as a new remote

```bash
git remote add salsa git@salsa.debian.org:wachin/xinput-plus.git
```

Note:  If you prefer to use HTTPS instead of SSH:

```bash
git remote add salsa https://salsa.debian.org/wachin/xinput-plus.git
```

### Step 3: Verify the configured remotes

```bash
git remote -v
```
You should see something like:

```
origin	https://github.com/wachin/xinput-plus (fetch)
origin	https://github.com/wachin/xinput-plus (push)
salsa	git@salsa.debian.org:wachin/xinput-plus.git (fetch)
salsa	git@salsa.debian.org:wachin/xinput-plus.git (push)
```

### Step 4: Force push your changes to Salsa

In my case I want to overwrite everything on Salsa regardless of what is there, so I will use `--force`. This command does not check the previous state and simply imposes your history:

```bash
git push salsa main --force
```

To force push all branches

```bash
git push salsa --all --force
```

Once the main branch has been uploaded, do not forget to synchronize the tags by forcing them:

```bash
git push salsa --tags --force
```

### Step 5: Push your changes to Salsa

The following is used to push the main branch (main or some other branch you have configured by default) and it will ask to fetch, merge, or pull to fix something, and the changes that exist on Salsa will be downloaded, which may not suit you:

```bash
git push salsa main
```

To push all branches

```bash
git push salsa --all
```
To push all tags:

```bash
git push salsa --tags
```

## Important prerequisites

1. **SSH key configured on Salsa**: To be able to push via SSH, you must have your public key added to your Salsa account.
2. **Write permissions**: You must be a member or have "Maintainer" access to the Salsa project.
3. **Consistent branch name**: Make sure the branch you want to synchronize has the same name in both repositories, or specify the mapping explicitly:


---

## 🔑 Difference between SSH and GPG on Salsa

|  Type   |                Main purpose                 |                      What do you use it for?                      |
| ------- | -------------------------------------------------- | ------------------------------------------------------------ |
| **SSH** | 🔐 Authentication to access Git repositories   | Doing `git push`, `git pull`, `git clone` via SSH            |
| **GPG** | ✍️ Signing commits/tags to verify authenticity | Making your commits appear as "Verified" in the web interface |

> 💡 **For your case** (synchronizing GitHub → Salsa), **you need to configure the SSH key**

---

## 🛠️ How to generate and add your SSH key to Salsa

### Step 1: Generate a new SSH key + passphrase

```bash
# Generate ED25519 key (recommended)
ssh-keygen -t ed25519 -C "tu-email@ejemplo.com" -f ~/.ssh/id_ed25519_salsa
```

Press **Enter** to accept the default location and set a secure **passphrase**, which you should write down somewhere or in a password manager, and then for example:

```bash
wachin@mx23:~
$ ssh-keygen -t ed25519 -C "tu-email@ejemplo.com" -f ~/.ssh/id_ed25519_salsa
Generating public/private ed25519 key pair.
Enter passphrase (empty for no passphrase): 
Enter same passphrase again: 
Your identification has been saved in /home/tuusuario/.ssh/id_ed25519_salsa
Your public key has been saved in /home/tuusuario/.ssh/id_ed25519_salsa.pub
The key fingerprint is:
SHA256:HKLASFASDADFDFhHIOUPOQWERIJdFAidalgaThWEgdH tu-email@ejemplo.com
The key's randomart image is:
+--[ED25519 256]--+
|. . .o o*=B++... |
|.+  ..oo+/.+o.  .|
|.o. ....+ O =.  .|
|+  o . . + = . . |
|o . . . S o + .  |
| .       o E o   |
|          . .    |
|                 |
|                 |
+----[SHA256]-----+
wachin@mx23:~
```

### Step 2: Copy your public key

Show the public key (the one ending in .pub)

```bash
cat ~/.ssh/id_ed25519_salsa.pub
```
Copy **all the content** that is shown (it starts with `ssh-ed25519`).

### Step 3: Add it to your Salsa account

1. Go to: [https://salsa.debian.org/-/user_settings/ssh_keys](https://salsa.debian.org/-/user_settings/ssh_keys) 
2. Paste the content of your public key into the **"Key"** field
3. Optional: Add an identifying title (e.g. "Debian 32-bit Laptop")
4. Click **"Add key"**

### Step 4: Configure Git to use your specific key

If you have multiple SSH keys, edit (or create) the file:

```bash
nano ~/.ssh/config
```

add this:

```bash
Host salsa.debian.org
    User git
    PreferredAuthentications publickey
    IdentityFile ~/.ssh/id_ed25519_salsa
```

This ensures that Git uses the correct key when connecting to Salsa


### Step 5: Verify the connection

Test authentication with Salsa:

```bash
ssh -T git@salsa.debian.org
```

and it will ask you this:

```bash
Enter passphrase for key '/home/tuusuario/.ssh/id_ed25519_salsa':
```

you must enter the previous passphrase and you should see a message like:

```
Welcome to GitLab, @wachin!
```

### Step 6. So you don't have to restart again

Every time you open a new terminal, you need an `ssh-agent` with your key loaded to exist.

#### Quick option (manual, when needed)

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519_salsa
```

#### Convenient option (automatic): install `keychain`

This makes KDE/terminals remember your key and not ask you for it all the time:

```bash
sudo apt install keychain
```

Then edit the bashrc file if you know how to use nano:

```bash
nano ~/.bashrc
```

if you don't know how to use [nano](https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-usar-nano-en-linux.html) use Gedit:

```bash
gedit ~/.bashrc
```

 add at the end of `~/.bashrc` :

```bash
eval "$(keychain --eval --agents ssh id_ed25519_salsa)"
```

Save and close

And so you don't have to log out, put in a terminal:

```bash
source ~/.bashrc
```

and done

## Now yes: synchronize from GitHub to Salsa


Follow the previous step:

`Step 4: Push your changes to Salsa`


## Common troubleshooting

|                  Error                   |             Possible cause             |                                         Solution                                          |
| ---------------------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------- |
| `Permission denied (publickey)`          | SSH key not added or not loaded    | Verify that the public key is on Salsa and use `ssh-add ~/.ssh/id_ed25519_salsa` [[7]] |
| `Could not resolve hostname`             | DNS/network problem                   | Restart terminal or check connection [[7]]                                               |
| Password prompt when doing `git push` | SSH is not configured correctly | Run `ssh -Tvvv git@salsa.debian.org` to debug [[7]]                             |

---

## ✅ Final verification

After pushing:
1. Visit https://salsa.debian.org/wachin/xinput-plus
2. Confirm that the recent commits from GitHub appear there
3. Verify that the branches and tags were synchronized

---

## Optional: Future bidirectional synchronization

Once configured, you can keep both repositories synchronized:

```bash
# Update from GitHub
git pull origin main

# Push changes to Salsa
git push salsa main

# Or vice versa: bring changes from Salsa and upload them to GitHub
git pull salsa main
git push origin main
```

---

## ⚠Important considerations

- **Commit history**: Git will preserve the entire history, original authors and dates when pushing to Salsa.
- **Conflicts**: If both repositories have diverged significantly, you might need to do a `git merge` or `git rebase` before pushing.
- **Debian-specific files**: If your project on Salsa is intended to be a Debian package, make sure the `debian/` directory is correctly structured according to packaging policies [[17]].

---

## 🛠Final verification

After running the commands:

```bash
# Verify that the branches are aligned
git log main salsa/main --oneline -3

# Or visit in your browser:
# 👉 https://salsa.debian.org/wachin/xinput-plus
```

After pushing, visit your project on Salsa, for example mine:  

https://salsa.debian.org/wachin/xinput-plus  

and verify that the commits, branches and tags were synchronized correctly.

---

If you find authentication errors, verify:
```bash
# Test SSH connection to Salsa
ssh -T git@salsa.debian.org

# Verify that your key is loaded
ssh-add -l
```



# `stale info` error! It is a protection mechanism of `--force-with-lease`.

This error occurs because your local repository **does not have updated information** about Salsa's remote state. Since `--force-with-lease` checks that you are not overwriting "new" changes that you are unaware of, it needs you to first update your remote reference.

You have two simple solutions:

---

## ✅ Option 1: The quick one (Recommended for your case)

Since you confirmed that **you want to overwrite everything on Salsa** regardless of what is there, use normal `--force`. This command does not check the previous state and simply imposes your history:

```bash
git push salsa main --force
```

> ⚠️ Enter your passphrase when it asks for it. This will completely overwrite the `main` branch on Salsa with your local version from GitHub.

---

## ✅ Option 2: Keep --force-with-lease (More "correct")

If you prefer to use the safe command, first update the remote information and then try again:

```bash
# 1. Update remote references without mixing code
git fetch salsa

# 2. Now yes, force with lease (you already have updated info)
git push salsa main --force-with-lease
```

---

## 🏁 Synchronize tags (Tags)

Once the main branch has been uploaded, do not forget to synchronize the tags:

```bash
git push salsa --tags --force
```

---


You should see that the history on Salsa is now **identical** to GitHub's. 🎉

---

## 📋 Command summary (Copy and paste)

```bash
# Quick and direct option:
git push salsa main --force
git push salsa --tags --force
```
