---
description: "How to fix the Git message saying your branch is ahead of origin/master by n commits by removing the local commits with git reset --hard."
tags:
  - git
  - git reset
  - commits
  - version control
  - origin/master
alternate: ES/git/20200501-git-rama-adelantada-a-origin/numero-de-commits
---
# Git: "Your branch is ahead of 'origin/master' by n (numbers) of commits"

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/git-tu-rama-esta-adelantada.html

---

The other day the power went out while I was doing a push and it was quite a few files, but the power went out and they were left about halfway, but then I tried to send them and I didn't have time and I left the terminal before I could send them, and well, because of everything, since about a month ago I haven't been able to send the files and now it shows me this:  

![](images/image_001.webp)  

but the problem is that in one of those commits a file went in that was bigger than what Git allows me to upload without having to buy more capacity, that is, I am using the free Git account, and the best thing for me in this case will be to delete all those 12 commits (in my case), of course first I have already removed the file that wouldn't let me upload. Well, to solve it I must put this in the terminal:  

### **SOLUTION**

    git reset --hard HEAD~12

this means that git will reset those 12 commits  

This is how it looks in the terminal:  

![](images/image_002.webp)  

if I now type:  

    git status

it shows me this:  

![](images/image_003.webp)  

and that's it, the problem was solved.  

### ANOTHER EXAMPLE

I want to push and I can't and it shows me in the terminal:   

![](images/image_004.webp)  

### **SOLUTION**

    git reset --hard HEAD~8

**REFERENCE:**  

**git: Removing the last commit**  
<https://gist.github.com/CrookedNumber/8964442>  

![](images/image_005.webp)
