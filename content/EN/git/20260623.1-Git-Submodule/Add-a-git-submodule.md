---
description: "When we develop a large project, sometimes we need to include another Git repository inside our source code."
tags:
  - linux
  - pyqt
  - python
  - git
alternate: ES/git/20260623.1-Git-Submodulo/Añadir_un_git_sub-modulo
---
# How to add a Git repository as a submodule inside another project

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7Dj0QPb8irAxQ4Vyd-a4JmTBybDXSXfvJQU9BsW78oSZP5Otn_28dUr6_wwJ-gqtfBE2Cj9jSVSy_OpNMEc567AcM3FvR3hTNMuEnGy50vIVc8Vvf6I6dxshooiejVjnDwEfPCKDApZpWzOQ7uwdAH-2VryNj1PFNhXJyUxQw7BrfoeYnGuFaMEpXFwQ/s16000-rw/Portada%20instala%20Sub-modulos%20en%20git.jpg)

When we develop a large project, sometimes we need to include another Git repository inside our source code. For example, it could be a collection of dictionaries, a third-party library, shared documentation, or any other component maintained independently.

For these cases, Git offers a feature called **submodules**, which lets you include a repository inside another one without copying or duplicating its content.

## What is a submodule?

A submodule is a reference to another Git repository stored inside our main project. This way:

* The main project keeps a reference to a specific revision of the external repository.
* The external repository can continue to be developed independently.
* There is no need to copy files manually.
* Updating dependencies is made easier.

## Example structure

Suppose we have the following project:

```
mi-proyecto/
├── src/
├── docs/
├── resources/
└── third-party/
```

And we want to add an external repository inside the `third-party` folder.

The desired result would be:

```
mi-proyecto/
├── src/
├── docs/
├── resources/
└── third-party/
    └── mi-biblioteca/
```

## Add the submodule

To add the repository, simply run:

```bash
git submodule add https://github.com/usuario/mi-biblioteca.git third-party/mi-biblioteca
```

Git will download the repository and automatically create the `.gitmodules` file.

## The `.gitmodules` file

After adding the submodule, Git generates a configuration similar to the following:

```
[submodule "third-party/mi-biblioteca"]
    path = third-party/mi-biblioteca
    url = https://github.com/usuario/mi-biblioteca.git
```

This file indicates:

* **path**: location where the submodule is inside the project.
* **url**: address of the remote repository.

Normally there is no need to edit this file manually.

## Commit the changes

Once the submodule has been added, we must record the changes in Git:

```bash
git add .gitmodules third-party/mi-biblioteca
git commit -m "Add submodule"
git push
```

## Clone a project that contains submodules

If another person clones the project using:

```bash
git clone https://github.com/usuario/mi-proyecto.git
```

the submodules will not be downloaded automatically.

To get them you must run:

```bash
git submodule update --init --recursive
```

Or clone directly with:

```bash
git clone --recursive https://github.com/usuario/mi-proyecto.git
```

## Update a submodule

To get the most recent changes from the external repository:

```bash
cd third-party/mi-biblioteca

git pull origin main
```

Then, from the main project:

```bash
git add third-party/mi-biblioteca
git commit -m "Update submodule"
git push
```

## Remove a submodule

If we no longer need the external repository, we can remove it with:

```bash
git submodule deinit -f third-party/mi-biblioteca

git rm -f third-party/mi-biblioteca

rm -rf .git/modules/third-party/mi-biblioteca
```

Then the change is committed:

```bash
git commit -m "Remove submodule"
git push
```

## Recommendations

A common practice is to store all external dependencies inside a dedicated folder:

```
third-party/
external/
vendor/
deps/
```

This makes it easier to:

* Keep the project organized.
* Quickly identify which components belong to third parties.
* Simplify building packages for Linux, Windows and macOS.
* Reduce the chance of accidentally modifying external code.

---

## Ignoring dirty submodule content (when you don't want them to appear as "modified")

By default, when there are untracked files or modifications inside a submodule, Git reports it in the main project's `git status` as:

```
modificados:     CARA (contenido no rastreado)
modificados:     pyzo (contenido no rastreado)
```

This happens even if the submodule still points to the same commit; the message only indicates that there are loose files inside it that Git is not tracking in that submodule.

### Why does it happen?

For example, in the research repository:

**[https://github.com/wachin/pyqt6-packaging-research/](https://github.com/wachin/pyqt6-packaging-research/)**

several submodules were added to study how PyQt6 applications are packaged:

```
CARA/
CustomKnight-Creator/
dikte/
napari/
napari-packaging/
pyzo/
PyQt6-Apps/TBO/
```

During the research, AI agents created files inside those submodules — such as `PACKAGING_STUDY.md`, `PYQT6_PACKAGING_TUTORIAL.md`, `opencode.json` — that are not part of the original repositories. As a result, every time `git status` was run, the six submodules appeared as "modified (untracked content)", generating unnecessary noise.

### Solution: `.gitignore` does not work

A first attempt was to add the submodule paths to `.gitignore`:

```
CARA/
CustomKnight-Creator/
dikte/
napari/
napari-packaging/
pyzo/
```

But this **did not work**. Git still reports the submodules because **they are already tracked as "gitlinks"** (links to a specific commit). `.gitignore` only affects untracked files, not directories that Git is already tracking.

### Correct solution: `ignore = dirty` in `.gitmodules`

The correct and clean way to silence this noise is to add the `ignore = dirty` option in the `.gitmodules` file, inside each submodule we want to exclude:

```
[submodule "CARA"]
	path = CARA
	url = https://github.com/pguntermann/CARA.git
	ignore = dirty
[submodule "pyzo"]
	path = pyzo
	url = https://github.com/pyzo/pyzo.git
	ignore = dirty
# ... and so on with each submodule
```

**Meaning of `ignore = dirty`:** Git ignores changes inside the submodule (modified or untracked files) and does **not** report them in the parent project's `git status`. However, it **will** report if the commit the submodule points to changes (for example, if you run `git pull` inside the submodule and then update the reference in the parent). This is important because a commit change is a real change in the main project.

**Other `ignore` options:**

| Value | Effect |
|---|---|
| `ignore = dirty` | Ignores dirty and untracked files, but reports commit changes. (Recommended) |
| `ignore = untracked` | Ignores only untracked files; reports modified files and commit changes. |
| `ignore = all` | Ignores everything: dirty files, untracked files and commit changes. Use it only if you want to silence the submodule completely. |

### Apply the changes without waiting for the commit

When editing `.gitmodules`, the changes may not be reflected immediately in the local `git status`. For them to take effect instantly, run:

```bash
git submodule sync
```

This updates the local submodule configuration from the modified `.gitmodules` file. After this, `git status` will no longer show the submodules as "modified".

### Brief explanation of the real case

In the repository:

[https://github.com/wachin/pyqt6-packaging-research](https://github.com/wachin/pyqt6-packaging-research)

submodules are used to study how other projects package Python/PyQt6 applications. The AI agents that analyzed those repositories created files inside each submodule (reports, studies, configurations). Since those files do not belong to the original repositories, they appear as "untracked content" in the main project's `git status`. The solution was to add `ignore = dirty` to each submodule in `.gitmodules`, and run `git submodule sync` so the change is reflected immediately.

---

God bless you

---

# References

**Git - Submodules Documentation**  
[https://git-scm.com/book/en/v2/Git-Tools-Submodules](https://git-scm.com/book/en/v2/Git-Tools-Submodules)

**Git Submodule Documentation**  
[https://git-scm.com/docs/git-submodule](https://git-scm.com/docs/git-submodule)

**Git Basics - Getting a Git Repository**  
[https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository](https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository)

**GitHub Docs - Working with Submodules**  
[https://docs.github.com/en/get-started/git-basics/about-git-submodules](https://docs.github.com/en/get-started/git-basics/about-git-submodules)

**GitHub Docs - Adding a Submodule to a Repository**  
[https://docs.github.com/en/get-started/git-basics/about-git-submodules#adding-a-submodule](https://docs.github.com/en/get-started/git-basics/about-git-submodules#adding-a-submodule)

**Atlassian Git Tutorials - Git Submodule**  
[https://www.atlassian.com/git/tutorials/git-submodule](https://www.atlassian.com/git/tutorials/git-submodule)

**Pro Git Book (Second Edition)**  
[https://git-scm.com/book/en/v2](https://git-scm.com/book/en/v2)

**Git Reference Manual**  
[https://git-scm.com/docs](https://git-scm.com/docs)
