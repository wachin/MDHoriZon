---
description: "This tutorial uses only the commands we used to save PDFAR's performance achievement in a Git branch and publish it on GitHub."
tags:
  - git
  - github
  - pdf
alternate: ES/git/20261009-Como-crear-y-cambiar-de-rama-en-git/Crear-cambiar-rama
---
# Tutorial: How to create and switch branches with Git

![](images/Portada.webp)

This tutorial uses only the commands we used to save PDFAR's performance achievement in a Git branch and publish it on GitHub.

## 1. Check the current branch

Open a terminal inside your project folder and run:

```
git branch --show-current
```

This command shows the name of the branch you are working on.

For example:

```
main
```

## 2. Create a new branch and switch to it

To create a branch and start working on it immediately, use:

```
git switch -c milestone/pdfar-large-pdf-performance
```

This command performs two actions:

* Creates the branch `milestone/pdfar-large-pdf-performance`.

* Automatically switches you to that branch.

Check that you are on the correct branch:

```
git branch --show-current
```

Expected result:

```
milestone/pdfar-large-pdf-performance
```

## 3. Publish the branch on GitHub

To upload the branch to GitHub and set up its remote tracking, run:

```
git push -u origin milestone/pdfar-large-pdf-performance
```

This command publishes the branch to the `origin` remote repository and sets up tracking between your local branch and the remote branch.

In our case, Git confirmed that the branch had been published correctly.

## 4. Switch between existing branches

When you want to switch from one branch to another, use `git switch` followed by the branch name.

To return to `main`:

```
git switch main
```

To return to the branch that keeps the PDFAR improvements:

```
git switch milestone/pdfar-large-pdf-performance
```

You can check where you are at any time:

```
git branch --show-current
```

## Command summary

| Action                          | Command                                            |
| ------------------------------- | -------------------------------------------------- |
| View the current branch         | `git branch --show-current`                        |
| Create a branch and switch to it | `git switch -c nombre-de-rama`                     |
| Publish the branch on GitHub    | `git push -u origin nombre-de-rama`                |
| Switch to `main`                | `git switch main`                                  |
| Switch to your backup branch    | `git switch milestone/pdfar-large-pdf-performance` |

## Tip for your PDFAR project

Keep `main` for main development and use `milestone/pdfar-large-pdf-performance` as a reference for the achievement you already tested.

If you make new improvements in the future and something stops working, you can return to that branch to recover the state you preserved.

Important: before switching branches, check that you do not have unsaved changes that could interfere with the switch.

---

## 5. Update a branch with the changes from `main`

Over time you will keep developing on `main` and want the `milestone/pdfar-large-pdf-performance` branch to receive those improvements too, so it does not fall behind.

To achieve this, the procedure is: **switch to the branch you want to update** and then **merge `main` into it**.

### Step 1: Check that you have no unsaved changes

Before switching branches, check the status:

```
git status
```

If `nothing to commit, working tree clean` appears, you can continue. If you have unsaved changes, save them first with `git add` + `git commit`, or store them temporarily with `git stash`.

### Step 2: Switch to the branch you want to update

```
git switch milestone/pdfar-large-pdf-performance
```

### Step 3: Merge `main` into that branch

```
git merge main
```

This command takes the commits from `main` and integrates them into the branch you are on (`milestone`). Order matters: `git merge` always merges **what you specify into the current branch**, not the other way around.

If the `milestone` branch had no commits of its own that were not in `main`, Git will do a **fast-forward** and show something like:

```
Actualizando bed3c66..210f349
Fast-forward
 last-agent.md        |   8 +++-
 src/pdfar/main.py    |  42 ++++++++++++++++++-
 src/pdfar/tabs.py    |   5 ++-
 src/pdfar/viewer.py  | 103 ++++++++++++++++++++++++++++++++++++++++++++--
 tests/test_resume.py | 260 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 5 files changed, 411 insertions(+), 7 deletions(-)
 create mode 100644 tests/test_resume.py
```

The fast-forward means that Git did not need to create a merge commit: it simply moved the `milestone` pointer forward, up to where `main` was. It is the best possible scenario.

If both branches had different commits of their own, Git would create a **merge commit** and, if there were changes on the same lines, it would ask you to resolve conflicts.

### Step 4: Publish the updated branch on GitHub

Since you already set up remote tracking before (with `git push -u origin ...` in step 3), you only need:

```
git push
```

Expected result:

```
Total 0 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/wachin/PDF-Advanced-Reader
   bed3c66..210f349  milestone/pdfar-large-pdf-performance -> milestone/pdfar-large-pdf-performance
```

### Step 5: Return to `main`

```
git switch main
```

### Procedure summary

| Step | Action                                          | Command                                            |
| ---- | ----------------------------------------------- | -------------------------------------------------- |
| 1    | Check that there are no unsaved changes         | `git status`                                       |
| 2    | Switch to the branch you want to update         | `git switch milestone/pdfar-large-pdf-performance` |
| 3    | Merge `main` into that branch                   | `git merge main`                                   |
| 4    | Publish the updated branch on GitHub            | `git push`                                         |
| 5    | Return to `main`                                | `git switch main`                                  |

### Important note about `git merge`

`git merge` does **not** work like `git merge source destination`. The correct syntax is:

```
git switch destination-branch
git merge source-branch
```

That is: first you place yourself on the branch that will **receive** the changes, and then you specify the branch that will **provide** the changes.

For example, if you are on `main` and run:

```
git merge milestone/pdfar-large-pdf-performance main
```

You would not be updating `milestone`, but rather trying to merge two branches into `main` (and passing `main` as an argument is redundant). That is why the correct order is always **switch first** and **merge afterwards**.

### Alternative: if you want a branch to be identical to `main`

If at some point you want `milestone` to be **exactly the same** as `main`, discarding any change exclusive to `milestone`, you can use:

```
git switch milestone/pdfar-large-pdf-performance
git reset --hard main
git push --force-with-lease origin milestone/pdfar-large-pdf-performance
```

Careful: `git reset --hard` **deletes** changes that exist only in `milestone`. Use it only if you are sure you do not need to keep them. For the normal flow, `git merge main` is always the recommended option.
