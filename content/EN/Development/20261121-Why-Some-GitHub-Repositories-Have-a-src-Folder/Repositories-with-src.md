---
description: "If you have ever opened a repository on GitHub and seen this:"
tags:
  - ubuntu
  - python
  - pip
  - rust
alternate: ES/Desarrollo/20261121-Xq-algunos-repo-tienen-src/repos-con-src
---
# Why do some GitHub repositories have a `src` folder?

![](images/Portada.webp)

If you have ever opened a repository on GitHub and seen this:

```
mi-proyecto/
├── src/
├── tests/
├── docs/
├── README.md
└── pyproject.toml
```

you may have wondered whether `src` is mandatory, whether GitHub requires it, or whether your
project "is wrong" for not having it.

The short answer is: **no, it is not mandatory, GitHub does not require it, and a Python program
works perfectly well without it**. `src` is an organizational convention, not a requirement of the
language or the platform.

Let's look at where it comes from and when it makes sense to use it.

## What `src` means

`src` is short for *source*. It is a folder where **what gets compiled or packaged** is stored,
separated from what surrounds it:

```
proyecto/
├── src/            source code
├── include/        public headers (in C/C++)
├── tests/          tests
├── docs/           documentation
├── scripts/        development utilities
├── assets/         resources
├── build/          generated files (usually ignored by git)
└── CMakeLists.txt  or pyproject.toml, Cargo.toml, pom.xml…
```

The idea is simple: configuration, documentation, and tests stay at the root; the code that makes
up the product lives in `src`.

## Where the custom comes from

It was not born on GitHub. It comes from build systems and the conventions of each ecosystem:

- **C and C++**: projects using Make, Autotools, or CMake usually separate `src/`
  (implementation) and `include/` (headers). The root build file indicates where the code is, and
  `build/` is left for object files and binaries.
- **Java with Maven or Gradle**: the convention is `src/main/java` for code and
  `src/test/java` for tests.
- **Rust with Cargo**: `src/main.rs` or `src/lib.rs` is such a strong convention that the tool
  expects it by default.
- **Python**: there is the so-called *src-layout* (`src/mi_paquete/`), a way of organizing packages
  that has become popular in published libraries.

On the other hand, **git and GitHub know nothing about `src`**. Git stores files and folders;
GitHub displays them. The word `src` does not activate any magic.

## Why having `src` helps

Even though it is not mandatory, the separation has real advantages:

1. **Immediate clarity.** Whoever opens the repository sees where the code is without having to
   guess among configuration files, test data, and examples.
2. **Simpler tools.** CMake, setuptools, Cargo, or Maven can point to a specific folder and leave
   `build/`, `dist/`, or `node_modules/` outside the source code.
3. **Cleaner packaging.** When building a library, `src` is included and tests, documents, or
   generated binaries are not dragged along.
4. **Less mixing.** Temporary files and build results do not pollute the code tree.
5. **Tests against what is installed.** In Python, the *src-layout* prevents tests from importing
   the package "by accident" from the current directory instead of testing what is actually
   installed.

## The Python case: not having `src` is not an error

In Python there are two common layouts and **both are valid**.

### Flat layout

```
mi-proyecto/
├── mi_paquete/
│   ├── __init__.py
│   └── modulo.py
├── tests/
│   └── test_modulo.py
├── main.py
└── pyproject.toml
```

It is perfectly normal in small applications, scripts, internal tools, learning projects, or
programs with a single entry point. `python main.py` works, the tests find the package, and there
is no problem at all.

### Layout with `src`

```
mi-proyecto/
├── src/
│   └── mi_paquete/
│       ├── __init__.py
│       └── modulo.py
├── tests/
│   └── test_modulo.py
├── pyproject.toml
└── README.md
```

Here the importable package is one level lower. For the tools to find it, you have to tell them,
for example with setuptools:

```toml
[tool.setuptools.packages.find]
where = ["src"]
```

or with Hatchling:

```toml
[tool.hatch.build.targets.wheel]
packages = ["src/mi_paquete"]
```

The result for whoever uses the package is the same: `import mi_paquete` keeps working.

## When it is worth using `src` in Python

It makes more sense when:

- you are publishing a **library** on PyPI (Python Package Index) or in a public repository;
- the project has **several entry points** or auxiliary tools;
- you want tests to run against the **installed** package and not against the accidental copy in
  the current directory;
- you package in CI (Continuous Integration) and want only what is in `src` to be included;
- you want to avoid a file with the same name as the package shadowing it when importing.

## When it is not needed

You do not need it for:

- a standalone script or a small application;
- a project you are learning from;
- a desktop app with a clear `main.py`;
- a Jupyter notebook or a collection of examples;
- a Django project, where `manage.py` and apps usually live at the root.

And of course, **not having `src` does not make you a worse programmer or make your project less
professional**.

## GitHub Actions and the `src` folder

GitHub Actions is GitHub's CI (Continuous Integration) and CD (Continuous Delivery) service: it
runs automated tasks — tests, packaging, publishing — defined in YAML (YAML Ain't Markup
Language) files inside `.github/workflows/`.

**Actions does not require `src`**. A flat project works the same: the workflow installs the
package, runs the tests, and publishes the result. The right question is not "does Actions force
me?", but "does `src` help me make the workflow more reliable?".

Using `src` usually helps in these cases:

- **Realistic installation.** The workflow runs `pip install .` (pip — *pip installs packages*,
  the Python package installer) and then runs the tests against what was installed. With `src`,
  it is harder for a test to accidentally import the copy in the current directory.
- **Verifiable packaging.** When building the *wheel*, only the package from `src` is included; if
  a file is missing, CI detects it before publishing.
- **Clearer paths.** `paths` filters, artifacts, and caches can point to `src/**` without being
  confused with tests, examples, or documents.
- **Explicit configuration.** In `pyproject.toml` (TOML — *Tom's Obvious Minimal Language*, a
  configuration format) you declare where the package is:

  ```toml
  [tool.setuptools.packages.find]
  where = ["src"]
  ```

A minimal workflow for a project with `src` could be:

```yaml
name: CI
on:
  push:
    paths:
      - "src/**"
      - "tests/**"
      - "pyproject.toml"
      - ".github/workflows/**"

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -e ".[test]"
      - run: python -m pytest
```

The same workflow works without `src`; only the location of the package and how the packaging tool
discovers it change. If your program is a small application, do not add `src` just to use Actions.

## How to ask an AI agent to migrate the project to `src`

If you use an AI agent to do the migration, the prompt must ask for more than "move the code to
`src`": a properly done *src-layout* changes imports, packaging configuration, tests, CI
(Continuous Integration), and sometimes the entry point. An agent that only moves folders and adds
`PYTHONPATH=src` has made a patch, not a migration.

### Generic template

Copy this and replace the values between `<...>`:

```text
Act as a senior software engineer. Migrate this repository to a
src-layout without changing its behavior.

Context:
- Repository: <path or web address>
- Language and build system: <Python/setuptools, Hatchling, Cargo, CMake...>
- Current public package: <name>
- Entry point(s): <python main.py, command, console...>
- Tests: <exact command I should run>

Before touching files:
1. Inspect the repository and tell me what is source code, what is configuration,
   what are tests, and what is packaged data.
2. Propose the target tree (src/<package>/...) and the list of files that move
   and those that do not.
3. Point out changes to imports, entry points, and packaging configuration.
4. If the project is not an installable package or the change breaks a public
   API (Application Programming Interface), stop and explain it to me before
   editing.

Rules:
- Use `git mv` to preserve history; do not copy and delete.
- Move the complete package to `src/<package>/`; do not leave a `src/` with
  loose modules or duplicate files.
- Update all imports, resource paths, entry points, scripts, tests, CI, Docker,
  Makefile, coverage, linters, and documentation.
- Configure packaging so it finds the package in `src` (for example,
  `package-dir`/`where = ["src"]`).
- Do not fix imports with `sys.path` or `PYTHONPATH=src`; the package must be
  installed and discovered correctly.
- Do not move tests, docs, examples, CI, or submodules/vendors unless I ask you to.
- Do not change the package's public name or its API without confirming it.
- Do not mix in unrelated refactors.

Mandatory verification:
- `pip install -e .`
- run the project's test command
- build the wheel/sdist (source distribution) and inspect that it contains the
  package
- run the real entry point
- look for old paths and imports left behind

Delivery:
- a branch and small, reviewable commits
- the complete diff
- the actual result of each command
- a list of risks or things you could not verify
```

### Concrete example: MarkTux

MarkTux is a special case because today it is not an installable package: it has `main.py`,
`core/`, `ui/`, and `tests/` at the root, and the editor lives in a submodule. A correct prompt
for requesting this migration would be:

```text
Migrate the MarkTux repository to a src-layout with the public package `marktux`.

Current state:
- `main.py`, `core/`, and `ui/` are at the root and are imported as `core` and `ui`.
- `tests/` imports `core` and `ui` directly.
- `libs/mtextedit` is an independent submodule; DO NOT move it.
- `external/`, `images/`, `docs`, and the configuration files are not moved.
- `pyproject.toml` does not exist.

Goal:
- Create `src/marktux/` with `core/`, `ui/`, and the entry point.
- Turn `main.py` into a thin entry point (wrapper or `__main__.py`) that keeps
  the `python main.py` command if possible, and add `python -m marktux`.
- Change the `core`/`ui` imports to `marktux.core`/`marktux.ui` throughout the
  application, tests, documentation, and AGENTS.md.
- Add `pyproject.toml` with setuptools, `[tool.setuptools] package-dir =
  {"" = "src"}`, `[tool.setuptools.packages.find] where = ["src"]`,
  dependencies from `requirements.txt`, and the corresponding entry point.
- Keep tests outside `src` and make them run against the installed package,
  without `sys.path` or `PYTHONPATH=src`.
- Update the README, CI commands, and any path pointing to `core/`, `ui/`, or
  `main.py`.

Before editing:
- Show me the proposed tree and the commit plan.
- If the import change breaks the public API, stop and propose alternatives.
- Do not touch `libs/mtextedit` or its internal files.

Verification:
- `pip install -e .`
- `python -m unittest discover -s tests -t .`
- `(cd libs/mtextedit && python -m unittest discover -s tests -t .)`
- `python -m marktux` and `python main.py`
- build the wheel and inspect its contents
```

Do not send that prompt without reading the agent's answer: in MarkTux the migration involves
renaming imports throughout the application and creating packaging metadata; if you only need to
run the app from the repository, the `src-layout` is optional.

## Common myths

- **"GitHub requires `src`"**: false. GitHub does not impose a folder structure.
- **"Without `src` the project is not serious"**: false. Many small and medium projects live
  happily at the root.
- **"`src` is only for compiled programs"**: false. It is also used in Python, JavaScript, or any
  language; it is an organizational convention.
- **"`src` and the package are the same thing"**: no. `src` is the container folder; the package
  is `src/mi_paquete/`.

## How to decide

Ask yourself three questions:

1. Am I going to publish this as a library or install it with `pip`?
2. Do I want the tests to use the installed package, not the one in the directory?
3. Does it help me separate code, tests, and configuration?

If you answer "yes" to several of them, the *src-layout* is a good option. If you are just
starting, it is a script or a small app, stay with the flat structure: it is simpler and perfectly
correct.

## Conclusion

`src` is a **convention**, not an obligation. It serves to separate the code that makes up the
product from everything else and fits especially well in large projects or published libraries.
In Python, a program without `src` works just as well; just choose the structure that makes your
project easier to understand and maintain.

---

### Abbreviations used in this article

| Abbreviation | Meaning |
|---|---|
| `src` | *source* |
| `CI` | *Continuous Integration* |
| `CD` | *Continuous Delivery* |
| `PyPI` | *Python Package Index* |
| `pip` | *pip installs packages* (Python package installer) |
| `TOML` | *Tom's Obvious Minimal Language* (configuration language) |
| `YAML` | *YAML Ain't Markup Language* (serialization language) |
| `AI` | Artificial Intelligence |
| `API` | *Application Programming Interface* |
| `sdist` | *source distribution* |

### Further reading

- Python Packaging User Guide: *src layout vs flat layout* —
  <https://packaging.python.org/en/latest/discussions/src-layout-vs-flat-layout/>
- Cargo Book: *Package Layout* —
  <https://doc.rust-lang.org/cargo/guide/project-layout.html>
- Maven: *Standard Directory Layout* —
  <https://maven.apache.org/guides/introduction/introduction-to-the-standard-directory-layout.html>
