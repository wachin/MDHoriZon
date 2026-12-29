---
description: "Git error message when a push is rejected because the current branch is behind its remote counterpart and how to fix it with git push -f."
tags:
  - git
  - git push
  - rejected push
  - fast-forward
  - remote repository
alternate: ES/git/20200428-git-push-rechazado/rama-detras-de-remoto
---
# Push failed for some references to "git repository": Updates were rejected because the tip of your current branch is behind its remote counterpart

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/10/fallo-el-push-de-algunas-referencias.html

---

This error appeared to me:

> Push failed for some references to "git repository": Updates were rejected because the tip of your current branch is behind its remote counterpart. Integrate the remote changes (that is, 'git pull ...') before pushing again. See 'Note about fast-forwards' in 'git push --help' for more details

Image:

![](images/image_001.webp)

The solution was to type in the terminal:

    git push -f

Source:   

**git rejected push non-fast-forward**  
<https://stackoverrun.com/es/q/4597574#21126526>  
