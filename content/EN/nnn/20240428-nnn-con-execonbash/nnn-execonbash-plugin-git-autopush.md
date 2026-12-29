---
description: "Use nnn with the execonbash plugin and an autopush script to run git add, commit and push on a repository, also via a Konsole launcher on Debian 12."
tags:
  - nnn
  - execonbash
  - git
  - automation
  - bash
alternate: ES/nnn/20240428-nnn-con-execonbash/autopush-para-git
---
# How to use nnn with the execonbash plugin to sync a git repository with the autopush script

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/09/Como-usar-nnn-con-plugin-execonbash-para-sincronizar-un-repositorio-git-con-scrip-autopush.html

---

### You can use the following script to sync a repository with push

First I should explain that this is for a single user who is using a GitHub repository and syncs it with git add . git commit -m update git push. To save myself from doing all those steps, I use the following script called:

auto-push-script.sh

which contains:

    #!/bin/bash

    ### Auto push script

    echo "Agregando cambios al stage..."
    git add .
    echo "Realizando commit..."
    git commit -m "Actualización $(date)"
    echo "Enviando cambios al repositorio remoto..."
    git push origin main
    echo "Proceso finalizado."
    read

to use it, I used to open a terminal in the folder where it was (of course I had already given it execution permissions by right-clicking and ticking the permissions tab) and type the command to run it:

./auto-push-script.sh

but I want to save myself those steps, so I'm using nnn

## Running a bash script in nnn with Ctrl + O by typing bash

On Linux, in the terminal, I'm using the nnn file manager (it is a command-line file manager)

**Install nnn**

    sudo apt install nnn

**Note:** nnn can also be used on Android with Termux.

And I want it to run a .sh file, which is a script I have. To run it with nnn I do the following: first I run nnn in the terminal, it opens, and there I look for the sh script:

auto-push-script.sh 

and in nnn I place the cursor on the script and press **Ctrl + O**, and it asks me: "**open with** " and I type: "**bash** " and press enter, and it asks me: **"c" li "g"ui?** and I type **c** and it runs right there, and all good. But I want it to run with fewer steps

## Creating a plugin for nnn to run a bash script

First install all the nnn plugins; put in the terminal:

    sh -c "$(curl -Ls https://raw.githubusercontent.com/jarun/nnn/master/plugins/getplugs)"

these same instructions are in (you can view them there or follow them directly from there):

<https://github.com/jarun/nnn/tree/master/plugins#installation>

## Plugin execonbash

For **nnn** to run **.sh** scripts with **bash** in fewer steps when pressing Enter, we must create the plugin and set up an action shortcut that loads the **nnn** configuration file. The following are the steps:

1.) **Create the nnn configuration file**: create it in your home directory by typing in the terminal:

    nano ~/.config/nnn/plugins/execonbash

If you don't know how to use nano, see this post: <https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-usar-nano-en-linux.html>

2.) There add the script to run **.sh** files: copy and paste the following content into the file:

    #!/bin/bash

    # Si el archivo tiene la extensión .sh, ejecútalo con bash
    if [[ "$1" == *.sh ]]; then
        bash "$1"
    fi

Save and close the file.

3.) **Give execution permissions**:

    chmod +x ~/.config/nnn/plugins/execonbash

4.1.) **Configure bash to use the plugins** (doesn't work on my Linux computer): According to the tutorial at:

<https://github.com/jarun/nnn/tree/master/plugins#configuration>

it gives an example to enable several scripts:

    export NNN_PLUG='f:finder;o:fzopen;p:mocq;d:diffs;t:nmount;v:imgview'

**Note**: If you use zsh or another shell, you must add it to that shell's configuration file.

but I'm not going to use all of those, only the following ones, including the one I created:

    export NNN_PLUG='f:finder;o:execonbash;p:launch;v:imgview'

**Permanently add the plugin configurations in bash** We must add to the file:

.bashrc

it is hidden in HOME; to see it, press Ctrl + H in your file manager

Log out and log back in. 

**Use our plugin**: Now, when you are in **nnn** and place yourself on a **.sh** script, simply press **;** and the **o** key, which in my case means I have to press:

Right Shift + ;

then the following should appear at the bottom left of nnn:

keys: f o p v

this means those keys are enabled for the plugins:

f finder

o execonbash

p launch

v imgview

and when you press the **o** key it will activate and the script will run

But this doesn't work on my 32-bit Debian 12 Linux; if it works on yours, go ahead, otherwise:

## To make the plugin work on Debian 12, I use a terminal launcher

To create a terminal launcher I'm using the Konsole terminal and the Dolphin file manager, and I have created the following script called:

Script_nnn_open_auto-push-script.sh

I have given it execution permissions by right-clicking, in the permissions tab, ticking it. This script contains the following:

    #!/bin/bash

    export NNN_PLUG='f:finder;o:execonbash;p:launch;v:imgview'

    konsole -p tabtitle='PFSLE' -e nnn "auto-push-script.sh"

    # export NNN_PLUG='f:finder;o:execonbash;p:launch;v:imgview'

    # Este comando define una variable de entorno llamada NNN_PLUG que configura los plugins disponibles para el administrador de archivos de línea de comandos nnn. Los plugins son funciones adicionales que extienden las capacidades de nnn. Al exportar esta variable en tu archivo ~/.bashrc o en el script que lance nnn, haces que estos plugins estén disponibles

    # export: Este comando establece una variable de entorno que estará disponible para todos los programas que se ejecuten en la sesión actual de la terminal.

    # NNN_PLUG: Es la variable de entorno específica de nnn que se utiliza para definir y configurar los plugins.

    # 'f:finder;o:execonbash;p:launch;v:imgview': Esta es la lista de plugins que se están configurando. Cada plugin se define con un par de valores separados por dos puntos (:), donde el primer valor es la tecla que activará el plugin y el segundo es el nombre del plugin. Los plugins en la lista son:

    # f:finder: Asocia la tecla f con el plugin finder. Este plugin generalmente se utiliza para buscar archivos o directorios de manera interactiva.

    # o:execonbash: Asocia la tecla o con el plugin execonbash. Este plugin se usa para ejecutar comandos en bash desde nnn.

    # p:launch: Asocia la tecla p con el plugin launch. Este plugin se utiliza para lanzar archivos o aplicaciones según su tipo.

    # v:imgview: Asocia la tecla v con el plugin imgview. Este plugin se utiliza para ver imágenes dentro de nnn.

    # - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

    # konsole -p tabtitle='PFSLE' -e nnn "auto-push-script.sh"

    # Este comando ejecuta el terminal konsole con opciones específicas para abrir una nueva pestaña con un título personalizado y ejecutar un archivo de script utilizando el administrador de archivos nnn. Aquí está el desglose de cada parte del comando:

    # konsole: Es el emulador de terminal predeterminado para el entorno de escritorio KDE en Linux.

    # -p tabtitle='PFSLE': Esta opción establece el título de la pestaña en PFSLE. La opción -p permite pasar propiedades personalizadas a konsole. En este caso, la propiedad tabtitle se utiliza para cambiar el título de la pestaña.

    # -e nnn "auto-push-script.sh": La opción -e especifica el comando que se ejecutará dentro de la terminal konsole. Aquí, se está utilizando nnn, que es un administrador de archivos de línea de comandos, para abrir el archivo de script auto-push-script.sh. Al abrir el archivo en nnn, puedes navegar por el archivo o ejecutarlo, pero en este caso usaremos el atajo de teclado "Shift + ;" para escribir ; y que se muestren las opciones keys: f o p y con lo cual presionaremos o para que se ejecute el script.

What is useful are the first three lines of code; the rest are explanations of what it does. 

For this script to work, the other script, named below, must be next to it:

auto-push-script.sh

for example, I use them in my repository:

    .
    ├── auto-push-script.sh
    ├── Categorías
    ├── LICENSE
    ├── README.md
    ├── Script_nnn_open_auto-push-script.sh
    ├── README.md
    └── Tutoriales

which you can see at:

<https://github.com/wachin/Facilitar-el-Software-Libre>

To use it, I simply double-click the script in Dolphin:

Script_nnn_open_auto-push-script.sh

and a Konsole window opens that asks:

    +----------------------------------------+
    | Dolphin                                |
    +----------------------------------------+
    | What do you want to do with this file? |
    |                                        |
    |  [ ] Don't ask again                   |
    |  [Open] [Run] [Cancel]                 |
    |                                        |
    +----------------------------------------+

click the "Run" button and a Konsole window opens with the script selected: **auto-push-script.sh**, and I press the keyboard shortcut: "**Shift + ;** " so that "**;** " is typed and it appears at the bottom left in nnn:

keys: f o p v 

and I press the **o** key and the script runs

![](images/image_001.webp)

and I leave you a short video:

[Watch the video on YouTube](https://www.youtube.com/watch?v=RRK2cLmTvd8)

## If you configure automatic script execution in Dolphin and it no longer works, what should you do?

If when you double-click the script (or another script):

Script_nnn_open_auto-push-script.sh

when the window that asks appears:

    +----------------------------------------+
    | Dolphin                                |
    +----------------------------------------+
    | What do you want to do with this file? |
    |                                        |
    |  [x] Don't ask again                   |
    |  [Open] [Run] [Cancel]                 |
    |                                        |
    +----------------------------------------+

if you tick:

**[ x ] Don't ask again**

and click:

**Run**

afterwards, when you double-click the "**Script_nnn_open_auto-push-script.sh** " script, the window that asked whether you wanted to run the script will no longer appear, and the plugin display in nnn will not work (I don't know why, or whether it works in any other version of Dolphin)

To make Dolphin (version 22.12 on Debian 12 — it may work in other versions, but check where the options are) ask you again whether you want to run a script, do the following:

  * Open **Dolphin**.
  * Access the preferences: go to **Settings > Configure Dolphin....**
  * Select the "**General** " tab in the configuration window.
  * Find the "**Confirmations** " section, and there in "**Open executable file** " open the small window and select: "**Always ask** "

God bless you
