---
description: "How to undo a repository fork on GitHub by importing it into a new repository and then deleting the original fork."
tags:
  - github
  - fork
  - repositories
  - git
alternate: ES/git/20240701-deshacer-fork-en-github/repositorio-bifurcado
---
# How to undo a fork of a repository on GitHub

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-desacer-una-bifurcacion-de-un-repositorio-de-github.html

---

You can duplicate the forked repository into a new repository (without the fork dependency) from the GitHub user interface and then delete the original fork:

  1. Log in to GitHub
  2. Select the + sign in the upper right corner and select Import repository.
  3. Import your forked repository (read and follow the instructions):   

![](images/image_001.webp)  

The new repository will not have the fork dependency  

  4. Delete the original forked repository in the repository settings.

NOTE: This approach will not preserve issues or pull requests.

**Based on:**

Delete fork dependency of a GitHub repository  
<https://stackoverflow.com/questions/16052477/delete-fork-dependency-of-a-github-repository>
