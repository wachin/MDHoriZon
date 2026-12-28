---
description: "If you are starting to publish your first program on GitHub, it is easy to fall into the trap of putting everything in the root, mixing code with data, and using names with uppercase letters…"
tags:
  - python
  - github
  - project structure
alternate: ES/Desarrollo/20260922-Python-Estructura-GitHub/Estructura_Python_GitHub
---
# How to Structure a Python Project for GitHub Without Getting Lost

![](images/Designer.webp)

If you are starting to publish your first program on GitHub, it is easy to fall into the trap of putting everything in the root, mixing code with data, and using names with uppercase letters. Then, when you want to install, test, or share it, everything breaks.

This guide explains the minimal professional structure I use today and why it works.

## 1. Repository name vs package name

* **GitHub repository:** `kebab-case`, all lowercase with hyphens. Example: `pdf-to-video-ai`. It is readable in URLs and is the PyPI and GitHub convention.
* **Python package:** `snake_case`, all lowercase with underscores. Example: `pdf_to_video_ai`. Python does not allow hyphens in import names.
* **Classes and modules:** `PascalCase` for classes, `snake_case` for modules and functions.

Do not use uppercase letters or spaces. A consistent name avoids import errors and problems on Windows and Linux.

## 2. Recommended layout: `src/`

```
pdf-to-video-ai/
├── src/
│   └── pdf_to_video_ai/
│       ├── __init__.py
│       ├── cli.py
│       └── ...
├── tests/
├── docs/
├── config.yaml
├── pyproject.toml
├── README.md
└── LICENSE
```

Why `src/`:
* It prevents importing the source code by accident while you develop.
* It lets you install the package in editable mode and test the real artifact that will be published.
* It keeps `tests/`, `docs/`, and configuration files outside the package.

## 3. Essential files

**pyproject.toml**: it is the current standard. It defines the name, version, dependencies, and how to build the package.

**README.md**: 30 lines maximum with what the program does, how to install it, and an example.

**requirements.txt / requirements-dev.txt**: separate production and development dependencies.

**LICENSE**: MIT or Apache-2.0 for open projects.

## 4. CLI and entry point

Use `__main__.py` for `python -m pdf_to_video_ai` and a `cli.py` with `argparse`. Declare an entry point in `pyproject.toml`:

```
[project.scripts]
pdf-to-video-ai = "pdf_to_video_ai.cli:main"
```

That way the user installs and runs `pdf-to-video-ai --help` without knowing about paths.

## 5. Configuration and i18n

* Load configuration with dataclasses from `config.yaml`.
* Code and UI in English, content in the user's language. Translate later with gettext/Babel, without touching the code.
* Record non-trivial decisions in `docs/decisions/`.

## 6. Best practices that save pain

* One package, one purpose.
* Tests in `tests/` with pytest.
* Lint with ruff/black and typing with mypy.
* Structured logs.
* Do not mix input data with code.

With this structure your project is installable, testable, and ready to publish on PyPI or GitHub without last-minute refactoring.

---

### References

* Python Packaging User Guide. Packaging Python Projects. https://packaging.python.org/
* The Hitchhiker’s Guide to Python. Best practices. https://docs.python-guide.org/
* PEP 621 -- Determining Project Metadata via pyproject.toml. https://peps.python.org/pep-0621/
* Google Python Style Guide. https://google.github.io/styleguide/pyguide.html
* Real Python. Python Project Structure. https://realpython.com/python-package-structure/
