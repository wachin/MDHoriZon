---
description: "Tutorial: How to install NVIDIA NGC CLI on Linux Debian, Ubuntu, AV Linux, and MX Linux"
tags:
  - debian
  - ubuntu
  - mx-linux
  - av-linux
alternate: ES/Inteligencia-Artificial/NVIDIA/20261105-instalar-ngc/ngc
---
Tutorial: How to install NVIDIA NGC CLI on Linux Debian, Ubuntu, AV Linux, and MX Linux

![](images/Portada.webp)

Installation verified on AV Linux MXe
 NGC CLI 4.36.6

In this tutorial we are going to document the procedure that we tested and that worked correctly on your AV Linux MXe computer.

The installation also works for Debian-based distributions, such as:
- Debian.
- Ubuntu.
- Linux Mint.
- AV Linux.
- MX Linux.
We will not use complicated installers or package managers. We will install the official NVIDIA ZIP file directly, keeping all its components and dependencies.
1. What is NVIDIA NGC CLI?
NVIDIA NGC CLI is a command-line tool that lets you interact with NVIDIA GPU Cloud (NGC).

Its functions include:
- Authenticating to an NVIDIA NGC account.
- Accessing NVIDIA resources and catalogs.
- Downloading available models and containers.
- Managing certain NVIDIA resources.
Official page:

NVIDIA NGC CLI – Download and Installation.
2. Download NVIDIA NGC CLI
Go to the official page:

Download NVIDIA NGC CLI.

Select the Linux version.

In our case we used version 4.36.6:

Download NGC CLI 4.36.6 for Linux (ZIP).

Save the file in the Downloads folder.
3. Extract the ZIP file
Open a terminal and go to the folder where you downloaded the file.

In our case:
cd ~/Descargas/NVIDIA


Extract the ZIP:
unzip ngccli_linux.zip


Go into the folder:
cd ngccli_linux/ngc-cli


Check its contents:
ls -la


4. Understand the file structure
This step is especially important.

NGC CLI is not a standalone executable. The ngc file needs the _internal folder, which contains the libraries and dependencies required to work.

The structure is similar to this:
ngc-cli/
│
├── _internal/
│   ├── aiohttp/
│   ├── boto3/
│   ├── botocore/
│   ├── yaml/
│   ├── certifi/
│   └── ...many other dependencies
│
└── ngc


In our case, the ngc.txt file, generated with tree > ngc.txt, recorded approximately:
- 2,405 files.
- 1,092 directories.
You should not copy only the ngc file. It is necessary to keep the entire _internal folder.
5. Install NGC CLI in /opt/ngc-cli/
We are going to use a centralized installation in /opt, keeping the original structure.

First, make sure you are inside:
~/Descargas/NVIDIA/ngccli_linux/ngc-cli


You can check it with:
pwd


Step 1. Create the installation directory
sudo mkdir -p /opt/ngc-cli


Step 2. Copy all files and directories
Run:
sudo cp -a . /opt/ngc-cli/


The -a parameter preserves the directory structure and file attributes during the copy.
Step 3. Give execution permissions
sudo chmod +x /opt/ngc-cli/ngc


Step 4. Create a symbolic link
sudo ln -sfn /opt/ngc-cli/ngc /usr/local/bin/ngc


This lets you run ngc from any terminal directory, without having to write the full path.

The final structure looks like this:
/opt/
└── ngc-cli/
    ├── _internal/
    │   ├── aiohttp/
    │   ├── boto3/
    │   ├── botocore/
    │   └── ...dependencies
    │
    └── ngc

/usr/local/bin/
└── ngc -> /opt/ngc-cli/ngc


6. Check that NGC CLI is installed
Run:
ngc --version


In our installation we got:
NGC CLI 4.36.6


Also check that the dependencies exist:
ls /opt/ngc-cli/_internal | head


In our case the following appeared:
81d243bd2c585b0f4821__mypyc.cpython-311-x86_64-linux-gnu.so
aiohttp
attrs-25.4.0.dist-info
base_library.zip
boto3
botocore
certifi
_cffi_backend.cpython-311-x86_64-linux-gnu.so
charset_normalizer
crypt


With this we check that the installation keeps both the executable and its libraries.
7. Configure NVIDIA authentication
Now we need an NGC API Key.

You can get it from:

NVIDIA – Personal API Keys.

Generate a personal key and save it in a safe place.

In the terminal run:
ngc config set


An interactive wizard will start.

In our case, we answered as follows:

First question: API Key
Enter API key [no-apikey]. Choices: [<VALID_APIKEY>, 'no-apikey']:


Enter your API Key.

Second question: output format
Enter CLI output format type [ascii]. Choices: ['ascii', 'csv', 'json']:


Type:
json


Third question: organization
Enter org [no-org]. Choices: ['0968509827014480']:


Enter your organization identifier:
0968509827014480


This identifier is an example corresponding to our configuration. Each user must select the organization available in their own account.

Fourth question: team
Enter team [no-team]. Choices: ['no-team']:


Simply press Enter.

You do not need to enter anything else because the available option is no-team.
8. Verify that the configuration works
When you complete the wizard, you should receive a message similar to this:
Validating configuration...
Successfully validated configuration.
Saving configuration...
Successfully saved NGC configuration to /home/usuario/.ngc/config


Now run the following checks.

Check the configuration:
ngc config current


In our installation we got:
[{
    "key": "apikey",
    "source": "user settings",
    "value": "******************************************************************RDE1"
},{
    "key": "format_type",
    "source": "user settings",
    "value": "json"
},{
    "key": "org",
    "source": "user settings",
    "value": "0968509827014480"
}]


Check the version:
ngc --version


Result:
NGC CLI 4.36.6


Installation and authentication verified
9. Location of important files
File or directory	Function
/opt/ngc-cli/	Complete installation
/opt/ngc-cli/ngc	Executable
/opt/ngc-cli/_internal/	Dependencies
/usr/local/bin/ngc	Symbolic link
~/.ngc/config	Configuration and API Key

Remember that ~/.ngc/config contains private information. You must not share it.
10. Commands used in this tutorial
This is the main installation sequence that we verified on AV Linux MXe:
# Enter the extracted folder
cd ~/Descargas/NVIDIA/ngccli_linux/ngc-cli

# Create the installation directory
sudo mkdir -p /opt/ngc-cli

# Copy the entire structure
sudo cp -a . /opt/ngc-cli/

# Give execution permissions
sudo chmod +x /opt/ngc-cli/ngc

# Create the symbolic link
sudo ln -sfn /opt/ngc-cli/ngc /usr/local/bin/ngc

# Check the installation
ngc --version

# Configure NVIDIA NGC
ngc config set

# Check the configuration
ngc config current



11. Compatibility with Linux distributions
Distribution	Considerations
Debian	Compatible family distribution; check architecture and dependencies.
Ubuntu	NVIDIA documents support for Ubuntu 16.04 and later.
Linux Mint	Based on Ubuntu; equivalent procedure.
MX Linux	Based on Debian; equivalent procedure.
AV Linux MXe	Tested

The download used is the Linux AMD64 (x86-64) version. For ARM64 machines a different package is needed. NVIDIA publishes both architectures. 

NVIDIA NGC+1

Additional official documentation:
- NVIDIA – Installing NGC CLI.
- NVIDIA – Quick Start Guide.
- NVIDIA – Versions and SHA256 checks.
Conclusion: this is the procedure that we used and verified on your AV Linux MXe. Keep the complete _internal folder and use the symbolic link to have the ngc command available globally. You do not need to install Python, pip, or additional dependencies for this NGC CLI installation.
