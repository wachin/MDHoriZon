---
description: "This tutorial explains how to install Codex in Termux on Android and how to enable the MCP Filesystem so that Codex can read and analyze projects…"
tags:
  - codex
  - openai
  - termux
  - android
  - mcp
alternate: ES/Inteligencia-Artificial/Open-AI/20260622.2-OpenAI-Codex-Termux/codex-en-Temux
---
# How to install OpenAI Codex in Termux (Android) with MCP Filesystem support

This tutorial explains how to install Codex in Termux on Android and how to enable the MCP Filesystem so that Codex can read and analyze projects stored on the phone.

![](images/01-Codex-en-Android.webp)

## 1. Update Termux

First we update the system packages:

```bash
pkg update && pkg upgrade -y
```

## 2. Install Node.js LTS

Codex needs Node.js.

```bash
pkg install nodejs-lts -y
```

We check:

```bash
node --version
npm --version
npx --version
```

Example:

```
v24.15.0
11.16.0
11.16.0
```

## 3. Install Codex for Termux

We install the version adapted for Android:

```bash
npm install -g @mmmbuto/codex-cli-termux@latest
```

We check:

```bash
codex --version
```

## 4. Log in

Before logging in from Termux, you must go to your computer where you have your ChatGPT session open:

[https://chatgpt.com/](https://chatgpt.com/)

and there go to:

**Settings**

and there in:

**Security and login**

Enable (by moving the toggle):

**Enable device code authorization for Codex**

Now if in Termux you enter

```bash
codex login
```

This will open a web browser on your Android phone, and follow the instructions that appear on screen to authenticate your account.

## 5. Create an MCP Filesystem

This MCP lets Codex read files from our projects.

```bash
codex mcp add filesystem -- npx -y @modelcontextprotocol/server-filesystem /storage/emulated/0/gh
```

Check:

```bash
codex mcp list
```

Something similar to the following should appear:

```
filesystem  npx  -y @modelcontextprotocol/server-filesystem /storage/emulated/0/gh
```

## 6. Configure startup_timeout_sec

Edit:

```bash
nano ~/.codex/config.toml
```

Typical content:

```toml
[projects."/storage/emulated/0/gh/whatsapp-termux-video-compressor"]
trust_level = "trusted"

[tui.model_availability_nux]
"gpt-5.5" = 4

[mcp_servers.filesystem]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-filesystem", "/storage/emulated/0/gh"]
startup_timeout_sec = 120
```

The parameter:

```toml
startup_timeout_sec = 120
```

gives more time for the MCP to finish starting up. Even so, the MCPs may not start at the beginning, so you will have to wait for them to start on their own later.

## 7. Update Codex if there are problems

During testing, errors related to internal MCPs appeared.

The version installed initially was:

```
0.137.0
```

Updating to the latest version helped resolve several problems:

```bash
npm install -g @mmmbuto/codex-cli-termux@latest
```

Check:

```bash
codex --version
```

**Note:** From time to time you have to update (if there are updates it will update)

## 8. Run Codex

Enter the project folder:

```bash
cd /storage/emulated/0/gh/mi-proyecto
```

Start Codex:

```bash
codex
```

**Note: **When using this Codex, many times at the beginning not all MCPs start, but using it anyway they later start on their own.

## 9. Usage examples

Analyze a project:

```
Use the filesystem MCP to review the files in this project and find possible errors.
```

Ask for improvements:

```
Review this project and suggest improvements.
```

Fix problems:

```
Fix the errors found and explain each change to me.
```

## 10. Git "dubious ownership" problem

If Codex reports:

```
fatal: detected dubious ownership
```

run:

```bash
git config --global --add safe.directory /storage/emulated/0/gh/mi-proyecto
```

## 11. Recommended packages to enhance Codex in Termux

Although Codex works correctly with a basic installation, there are several tools that can significantly improve its ability to analyze projects, search for files, locate functions and work with Git repositories.

### Recommended installation

```bash
pkg install git ripgrep fd jq tree -y
```

### Git

```bash
pkg install git -y
```

Git allows Codex to:

* Analyze Git repositories.
* See modified files.
* Review change history.
* Create patches and commits.
* Compare file versions.

Without Git, many software development tasks will be limited.

### Ripgrep (rg)

```bash
pkg install ripgrep -y
```

Ripgrep is an extremely fast tool for searching text inside projects.

Codex can use it to:

* Search for functions.
* Find classes.
* Locate variables.
* Find specific text strings.
* Analyze large projects quickly.

For example, search for where a given function is used.

### FD

```bash
pkg install fd -y
```

FD is a modern and fast alternative to the `find` command.

Codex can use it to:

* Find files quickly.
* Locate configurations.
* Search for Python, JavaScript, Markdown files, etc.
* Navigate large directory trees.

### JQ

```bash
pkg install jq -y
```

JQ lets you process JSON files from the command line.

Codex can use it to:

* Analyze `package.json`.
* Review JSON configurations.
* Process API responses.
* Modify JSON files automatically.

### Tree

```bash
pkg install tree -y
```

Tree shows the complete structure of a project.

Codex can use it to:

* Understand folder organization.
* Analyze complex projects.
* Show the structure of a repository.

Example:

```bash
tree -L 2
```

### Tree-sitter (optional)

If it is available in your Termux repository:

```bash
pkg install tree-sitter -y
```

Tree-sitter is an advanced library for analyzing source code.

Many modern analyzers use it to understand:

* Functions.
* Classes.
* Variables.
* Syntactic structures.

Although Codex does not strictly need it, it can be useful for auxiliary code analysis tools.

### Check which tools Codex can use

You can ask Codex directly:

```
What external tools do you detect as available in this environment?
```

or also:

```
Check if you have access to git, rg, fd, jq and tree.
```

This way you can verify exactly which external tools it detects and can use inside Termux.

---

## 12. Additional tools for Codex-assisted development

These tools are not necessary to use Codex, but they can be very useful depending on the type of project.

### Python

```bash
pkg install python -y
```

Allows Codex to:

* Run Python scripts.
* Validate syntax.
* Run tests.
* Create auxiliary tools.

### Clang

```bash
pkg install clang -y
```

Allows compiling programs in:

* C
* C++

Codex can use it to verify compilation and fix code errors.

### Make

```bash
pkg install make -y
```

Many projects use `Makefile` files.

Codex can:

* Compile projects.
* Run automated tasks.
* Launch test suites.

### ZIP and UNZIP

```bash
pkg install zip unzip -y
```

They allow:

* Creating ZIP packages.
* Decompressing projects.
* Analyzing code distributed in compressed files.

### Yarn

```bash
pkg install yarn -y
```

Alternative package manager for Node.js.

Codex can use it to:

* Install dependencies.
* Run JavaScript project scripts.
* Manage React, Vue, Angular and Node.js projects.

### Other useful tools

#### FFmpeg

```bash
pkg install ffmpeg -y
```

Especially useful for:

* Audio.
* Video.
* Multimedia conversion.
* Automating audiovisual tasks.

#### ImageMagick

```bash
pkg install imagemagick -y
```

It allows:

* Converting images.
* Resizing images.
* Automating graphics processes.

#### Curl

```bash
pkg install curl -y
```

Lets you download files and query APIs from the terminal.

#### Wget

```bash
pkg install wget -y
```

Classic alternative for downloading files.

#### SQLite

```bash
pkg install sqlite -y
```

Very useful for projects that use SQLite databases.

### Recommended full installation

```bash
pkg install git ripgrep fd jq tree python clang make zip unzip yarn ffmpeg imagemagick curl wget sqlite -y
```

With these tools installed, Codex will have access to a much more complete development environment and will be able to help you with a wider variety of tasks.

---

## 13. What to do if the message "Codex ran out of room in the model's context window" appears?

While working with large projects in Codex, especially when using MCPs like Filesystem to analyze numerous files, the following message may appear:

```
Codex ran out of room in the model's context window.
Start a new thread or clear earlier history before retrying.
```

This message does not indicate an error in Termux, in Android, in the MCP Filesystem or in the project being developed.

What happens is that the current conversation has accumulated too much information:

* Previous messages.
* Files read.
* Tool results.
* Generated explanations.
* Changes made.
* Complete session history.

When the amount of information exceeds the temporary memory available for the conversation, Codex asks you to start a new session.

### The best solution

Before closing the current session, it is advisable to ask Codex for a complete summary of the work done.

For example:

```
Summarize everything done in this project so far.

Include:
- Project objective.
- Modified files.
- Problems fixed.
- Pending tasks.
- Next steps.

Generate a technical summary to continue in a new session,
with the name "development_session_summary.md"
```

or you can also ask for the name to be:

```bash
nano PROJECT_STATUS.md
```

### Continue the work in a new session

Once the summary is saved:

1. Close the current Codex session.
2. Open a new session.
3. Ask Codex to read the summary file.

For example:

```
Read the PROJECT_STATUS.md file and continue the work from there.
```

This way the context is quickly recovered without needing to repeat the entire previous conversation.

### Recommendation for large projects

In long-running projects it is a good practice to keep a file such as:

```
PROJECT_STATUS.md
```

or

```
TODO.md
```

updated periodically.

You can even ask Codex:

```
Update PROJECT_STATUS.md with:

- Current project status.
- Changes made.
- Pending problems.
- Next steps.
```

This makes it easy to continue the work even after several days or weeks.

### Reduce context consumption

Another useful strategy is to ask Codex to analyze only the necessary files.

For example:

```
Analyze only:

- main.py
- database.py
- README.md

Ignore the rest of the project.
```

The fewer files and results Codex has to remember, the longer it will be able to work before reaching the context limit.

---

God bless you

--- 

# References

**OpenAI Codex Documentation**  
[https://developers.openai.com/codex/](https://developers.openai.com/codex/)

**OpenAI Codex Configuration Reference**  
[https://developers.openai.com/codex/config-reference](https://developers.openai.com/codex/config-reference)

**Model Context Protocol (MCP) Official Website**  
[https://modelcontextprotocol.io/](https://modelcontextprotocol.io/)

**Model Context Protocol (MCP) GitHub Organization**  
[https://github.com/modelcontextprotocol](https://github.com/modelcontextprotocol)

**Filesystem MCP Server**  
[https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)

**OpenAI Codex GitHub Repository**  
[https://github.com/openai/codex](https://github.com/openai/codex)

**Termux Official Website**  
[https://termux.dev/](https://termux.dev/)

**Termux Package Management Documentation**  
[https://wiki.termux.com/wiki/Package_Management](https://wiki.termux.com/wiki/Package_Management)

**Ripgrep (rg)**  
[https://github.com/BurntSushi/ripgrep](https://github.com/BurntSushi/ripgrep)

**FD - Simple, Fast and User-Friendly Alternative to Find**  
[https://github.com/sharkdp/fd](https://github.com/sharkdp/fd)

**JQ - Command-line JSON Processor**  
[https://jqlang.github.io/jq/](https://jqlang.github.io/jq/)

**Git Documentation**  
[https://git-scm.com/doc](https://git-scm.com/doc)

**Tree Utility**  
[https://oldmanprogrammer.net/source.php?dir=projects/tree](https://oldmanprogrammer.net/source.php?dir=projects/tree)

**Tree-sitter**  
[https://tree-sitter.github.io/tree-sitter/](https://tree-sitter.github.io/tree-sitter/)

**Node.js**  
[https://nodejs.org/](https://nodejs.org/)

**npm Documentation**  
[https://docs.npmjs.com/](https://docs.npmjs.com/)

**Yarn Package Manager**  
[https://yarnpkg.com/](https://yarnpkg.com/)

**FFmpeg**  
[https://ffmpeg.org/](https://ffmpeg.org/)

**ImageMagick**  
[https://imagemagick.org/](https://imagemagick.org/)

**SQLite Documentation**  
[https://sqlite.org/docs.html](https://sqlite.org/docs.html)




