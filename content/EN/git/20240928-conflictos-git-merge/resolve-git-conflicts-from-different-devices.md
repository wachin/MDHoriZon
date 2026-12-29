---
description: "Steps with git clone, fetch, diff, merge and status to resolve conflicts when syncing a repository edited from two computers."
tags:
  - git
  - merge
  - conflicts
  - repository
  - synchronization
alternate: ES/git/20240928-conflictos-git-merge/entre-dispositivos
---
# How to resolve conflicts in a git repository with merge from different devices

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/blog-post_09.html

---

I have a repository for my RisenPC Fluxbox project and I frequently edit it from two different computers, and these are some investigations to learn how to use git to keep the repositories synchronized by resolving conflicts between them, and to know how to check the differences between the local branch and the remote branch. Here are the detailed steps:

![](images/image_001.webp)

### 1. Clone the repository

Clone the repository to your local machine:

    git clone https://github.com/wachin/RisenPC-Fluxbox-ES
    cd RisenPC-Fluxbox-ES

Copy

### 2. Run `fetch`

Get the most recent changes from the remote repository without applying them yet:

    git fetch origin

Copy

### 3. Check the differences

To see the differences between your local branch and the remote branch, you can use `git diff`. Assuming you are on the `main` branch:

    git diff main origin/main

Copy

This command will show you the differences between your local `main` branch and the `main` branch in the remote repository. You will see which lines have been added, modified or deleted compared to your local copy.

### 4. Review the status of your local branch

You can check the status of your local branch with:

    git status

Copy

This will give you an idea of whether there are pending changes in your local branch that have not been committed.

### 5. Merge the changes

If you are ready to merge the changes from the remote repository into your local branch, you can do:

    git merge origin/main

Copy

### Complete Example

Below is a complete example of all the steps together:

    # Clone the repository (if you haven't done it)
    git clone https://github.com/wachin/RisenPC-Fluxbox-ES
    cd RisenPC-Fluxbox-ES

    # Run fetch to get the most recent changes
    git fetch origin

    # Check the differences between your local branch and the remote branch
    git diff main origin/main

    # Merge the changes from the remote branch into your local branch
    git merge origin/main

    # Check the status of your repository
    git status

Copy

### Resolve Conflicts (if any)

If there are conflicts during the merge, Git will notify you and you will have to resolve them manually. Open the files with conflicts, make the necessary changes and then mark the files as resolved:

    # Edit files with conflicts and resolve the changes
    git add [archivo-con-conflicto]

    # Finish the merge
    git commit

Copy

Following these steps, you should be able to check and merge the changes from the remote repository into your local branch without problems.
