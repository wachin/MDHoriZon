---
description: "Here is the tutorial written especially for your blog."
tags:
  - debian
  - ubuntu
  - mx-linux
  - linux
alternate: ES/Inteligencia-Artificial/REA/20261107-Instalar-REA-y-herramienta-para-APK-en-Linux/REA-APK-Linux
---
Here is the tutorial written especially for your blog. It is structured step by step, using **exclusively** the commands and solutions that worked for you in our session, and explaining the *why* of each step so readers can understand it easily.

You can copy and paste this text directly into your Markdown editor for the blog.

***

# How to Install REA (Reverse Engineer Anything) and JADX to Analyze APKs on Linux

![](images/Portada.webp)

**REA** (Reverse Engineer Anything) is a powerful reverse engineering tool that integrates with AI assistants (such as DeepSeek Harness or Claude) to analyze all kinds of files. If your goal is to audit or investigate an Android application (APK), REA needs a specialized engine called **JADX**.

In this tutorial, we will see how to install REA on Linux and how to manually configure the JADX engine so the AI can decompile and analyze Android applications step by step.

---

## Step 1: Prepare Node.js (REA's foundation)

REA runs on Node.js. To avoid compatibility errors (like the dreaded `EBADENGINE` error), you need a recent version. The tool requires at least version **22.23.4** or **24.22.1**.

If you are on Debian, Ubuntu, or MX Linux, you can update your Node.js through the repositories (if you already use NodeSource) or simply by updating your system:

```bash
sudo apt update && sudo apt upgrade
```

You can check your current version with:
```bash
node --version
```
*(If you have a version lower than 22.23.4, the REA installer will stop and ask you to update).*

---

## Step 2: Install REA in your AI client

The simplest way to install REA is to use `npx`. Open your terminal and run the installer indicating the client you use (in this example, we will use `dsh` for DeepSeek Harness):

```bash
npx rea-agents@latest setup --client dsh
```

The installer will show you a summary of what it is going to do. It will ask you whether you want to apply the changes (create the MCP configuration file and download the reverse engineering skill). Select **"Yes, apply"**.

> ⚠️ **Important:** Once the installation is finished, **you must restart your AI client** (close and reopen DeepSeek Harness) so it loads the new MCP server.

---

## Step 3: Prerequisites for Android (Java and tools)

For the AI to read an APK, you need external tools. On Linux (Debian/Ubuntu), install the following:

1.  **JDK 17 or higher** (JADX needs it to work; version 25 works perfectly):
    ```bash
    sudo apt install openjdk-17-jdk
    ```
2.  **Optional but recommended tools** (for resources and extraction from the device):
    ```bash
    sudo apt install apktool adb
    ```

---

## Step 4: Download the JADX engine (Manual)

REA does not download JADX for you for security reasons. You must get it yourself.

1. Go to the official releases page on GitHub:
   [https://github.com/1013503897/jadx-headless-mcp/releases](https://github.com/1013503897/jadx-headless-mcp/releases)
2. Look for the most recent version (at the top). At the time of writing this, it is **v0.8.0**, but the number may change.
3. In the **Assets** section, click the file ending in **`-all.jar`** (for example: `jadx-headless-mcp-0.8.0-all.jar`).
4. Move the file to a stable folder. For example:
   ```bash
   mkdir -p ~/.local/share/rea/android/
   mv ~/Descargas/jadx-headless-mcp-*-all.jar ~/.local/share/rea/android/
   ```

---

## Step 5: Configure the environment variable

REA needs to know exactly where you saved that `.jar` file. Open your terminal configuration file:

```bash
nano ~/.bashrc
```

Add the following line at the end of the file (make sure to put the exact name of your `.jar` file):

```bash
export REA_JADX_MCP_JAR="$HOME/.local/share/rea/android/jadx-headless-mcp-0.8.0-all.jar"
```

Save the file, close the editor, and reload your terminal to apply the changes:
```bash
source ~/.bashrc
```
You can check that the path is correct by running `echo $REA_JADX_MCP_JAR`.

---

## Step 6: Refresh the REA configuration

Since you added a new environment variable (`REA_JADX_MCP_JAR`) after installing REA initially, you must run setup again so the AI client detects it:

```bash
npx rea-agents@latest setup --client dsh
```
Say **"Yes, apply"** again and, when finished, **restart your AI client** (DeepSeek Harness).

---

## Step 7: Verify the installation

To confirm that everything went well, run REA's "doctor" command:

```bash
npx rea-agents@latest doctor --client dsh
```

You will see a long report. Look for the block called `providerInspections` and find the `- id: jadx` section. If everything is fine, it should look like this:

```yaml
  - id: jadx
    configured: true
    available: true
    registrationEnvironment:
      REA_JADX_MCP_JAR: /home/tu-usuario/.local/share/rea/android/jadx-headless-mcp-0.8.0-all.jar
```

*Note: If the report shows `configured: false`, make sure you have restarted your AI client from the same terminal where you ran `source ~/.bashrc`.*

---

## Ready to analyze!

With `available: true`, your AI now has the ability to open and understand Android applications. You can test it in a chat session with your AI client using a prompt like:

> *"Use REA to analyze the APK `/ruta/a/tu/app.apk`. Extract the package name, exported activities, and manifest permissions, showing the evidence."*

Happy reverse engineering!
