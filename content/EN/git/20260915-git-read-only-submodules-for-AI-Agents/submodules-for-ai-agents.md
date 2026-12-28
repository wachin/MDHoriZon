---
description: "When you are developing a program assisted by an AI agent (such as Claude Code, Copilot, Cursor, opencode, or others), and you also keep in the same…"
tags:
  - git
  - submodules
  - artificial intelligence
alternate: ES/git/20260915-git-sub-modulos-de-consulta-para-Agentes-IA/submodulos-consulta-ia
---
# Read-only git submodules for AI Agents

![](images/Portada.webp)

When you are developing a program assisted by an AI agent (such as
Claude Code, Copilot, Cursor, opencode, or others), and you also keep in the
same repository a folder with **GitHub submodules that are only
for reference** (reference code that is *not* part of your program),
two very specific risks arise:

1. **The agent "gets confused" and integrates that reference code as if it were
   yours** (imports it, copies it, or puts it into the package/packaging).
2. **Your project's tools process it by mistake** — for example, the
   test runner picks up the submodules' tests, or the builder packages them
   into your artifact, bloating the binary or breaking the build.

In this article I tell you what is happening, why it happens, and the concrete
solution we apply in **Linux File Manager**, a file manager in
Python + PyQt6 whose repository has a `third-party/` folder with the reference
code from Thunar and other file managers.

---

## The scenario

Imagine this structure:

```text
tu-proyecto/
├── src/                     ← YOUR code
├── tests/                   ← YOUR tests
├── pyproject.toml           ← packaging/test configuration
├── AGENTS.md                ← instructions for the AI agent
└── third-party/             ← REFERENCE ONLY, NOT part of the program
    ├── thunar/              ← reference submodule (GTK)
    └── dde-file-manager/    ← reference submodule (Qt)
```

Submodules are added with:

```bash
git submodule add https://github.com/.../thunar third-party/thunar
```

**The problem:** neither `git` nor Python knows that "third-party is read-only".
For the AI agent and for your tools, those `*.py`, `*.c`, or `*.ts` files are
simply code files inside the tree.

---

## What can go wrong (with real examples)

### 1. The test runner picks up the submodule's tests

Without configuration, `pytest` walks the current directory looking for
`test_*.py` files. If one of your submodules has its own `tests/` folder (very
common), pytest **tries to run its tests** with your environment.

In our case something very specific happened: we added a submodule called
`repopath-sanitizer` that brought `tests/test_engine.py` and
`tests/test_pathrules.py`. Suddenly, when running `pytest`, "collection" errors
appeared from a project that was not ours.

### 2. The packager includes the submodules in your artifact

If your build uses package *autodiscovery* (for example
`setuptools` with `find`), it may try to package the code from
`third-party/` too, publishing inside your package files that do not belong to you
and that may also have **licenses incompatible** with yours.

In *Linux File Manager* (GPL-3.0-or-later) the reference submodules are
GPL-2+ or other licenses, so mixing them into the binary would also be a legal
problem, not only a technical one.

### 3. The AI agent "learns" from the wrong code

Agents read files from the tree. If it is not made clear to them that `third-party/`
is only reference, they can:

- Import functions/constants from there into your code.
- Copy patterns that do **not** match your architecture.
- Write documentation or tests citing that code as if it were yours.

---

## The solution (4 layers of defense)

The key is to **explicitly exclude** the reference folder in each
tool and **document it** so the agent respects it. Apply these
four layers:

### 1. Documentation for the agent: `AGENTS.md` (or `CLAUDE.md`)

Be explicit from the start. Put in the guide that the agent reads
automatically something like:

```markdown
## Golden rule

`third-party/` contains GitHub submodules used ONLY as reference.
- They are READ-ONLY: never built, imported, or copied.
- They must NEVER appear in imports, packaging, or tests.
- If you need to study a pattern, re-express the logic in `src/`, do not paste code.
```

This cuts the problem at the root: **the agent is the first thing that reads this**.

### 2. Configure your test runner

In `pyproject.toml`:

```toml
[tool.pytest.ini_options]
testpaths = ["tests"]
norecursedirs = ["third-party", ".git", "node_modules", ".venv"]
```

With `testpaths` you limit collection to your tests; with `norecursedirs`
you prevent something from "sneaking in" from directories that are not yours.

### 3. Restrict packaging

With `setuptools`:

```toml
[tool.setuptools.packages.find]
where = ["."]
include = ["tu_paquete*"]   # ONLY your package, not third-party
```

This guarantees that reference code never enters your wheel/package.

### 4. Isolate your environment noise in `.gitignore`

It is not for `third-party/` itself (which you do want to version as a submodule),
but it is for `__pycache__`, `*.egg-info`, `build/`, etc., so that the
agent and tools do not "see" intermediate artifacts.

```gitignore
__pycache__/
*.egg-info/
build/
dist/
```

---

## Result

After applying the four layers in *Linux File Manager*:

- `pytest -q` stopped collecting the submodules' tests and
  went back to running **only** our tests (which also all pass).
- The published package contains only `lfmapp/`, our code.
- The AI agent receives clear instructions and no longer mixes reference
  code with ours.

The lesson is simple: **when you mix "reference" code with your code in the
same repository, the separation is not provided by `git` or the language — you provide it, with
explicit configuration and a guide that the agent reads first.**

---

## Summary in three sentences

1. Use a `third-party/` folder only for reference and **say so in `AGENTS.md`**.
2. Exclude it from `pytest` (`testpaths` + `norecursedirs`) and from packaging
   (`packages.find.include`).
3. Verify with your agent that **no import, test, or package** points to that folder.
