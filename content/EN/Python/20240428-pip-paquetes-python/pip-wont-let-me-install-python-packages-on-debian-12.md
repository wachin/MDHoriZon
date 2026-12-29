---
description: "In 2024 the only way that worked for me to install pip packages on Debian 12 is to use venv, Python's virtual environment."
tags:
  - pip
  - venv
  - python
  - debian 12
  - virtual environment
alternate: ES/Python/20240428-pip-paquetes-python/error-en-debian-12
---
# pip does not let me install Python packages on Debian 12

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/pip-no-me-deja-instalar-paquetes-de-python-en-debian-12.html

---

The following image is from a test I have done to verify that venv works correctly:

![](images/image_001.webp)

The following image is from a test I have done to verify that venv works correctly:

In 2024 the only way that has worked for me to install packages from pip is by using venv, Python's virtual environment

So that you can use Python programs that depend on pip packages, this is the solution

Install

    sudo apt install python3 python3-pip python3.*-venv

now in HOME open a terminal because we need to use the command "python3 -m venv .venv", which is used to create a virtual environment in Python; this command only has to be used once. Put in the terminal:

    python3 -m venv .venv

and the virtual environment will be created

A virtual environment is a tool that allows you to keep specific dependencies and packages for a project isolated from the global Python system. This is especially useful to avoid conflicts between package versions in different projects.

You can create multiple virtual environments with different names to isolate different projects and their dependencies. This is a very common practice in Python development to keep better control over packages and avoid conflicts between projects.

## Activate the virtual environment

Now there in HOME, in the terminal, put:

    source .venv/bin/activate

My username is wachin and the machine name is netinst, and below I show you how I put the command and what appears in the terminal:

    wachin@netinst:~$ source .venv/bin/activate
    (.venv) wachin@netinst:~$

if I put ls the directories are shown normally:

    /home/wachin/Descargas
    /home/wachin/Documentos
    /home/wachin/Escritorio
    /home/wachin/Música
    etc

and if I put: ls -a the hidden files are also shown:

    /home/wachin/.cache /home/wachin/.config
    /home/wachin/.local
    /home/wachin/.venv
    /home/wachin/Descargas
    /home/wachin/Documentos
    /home/wachin/Escritorio
    /home/wachin/Música
    etc

As you can see, the .venv folder is there

the mentioned command activates the virtual environment, and from now on we can install pip packages inside the virtual environment:

    pip install nombre_del_paquete

Example: I am going to install to do a test:

    pip install requests

### Navigating with cd from the virtual environment to the place where the Python script is

Once you have activated .venv and when it is already like this:

    wachin@netinst:~$ source .venv/bin/activate
    (.venv) wachin@netinst:~$

there you can clone or download some code and run it there, but if you have it in another path, use cd to move to the path where you have the code, for example:

    wachin@netinst:~$ source .venv/bin/activate
    (.venv) wachin@netinst:~$ cd ruta-a-el-codigo-a-usar

and it will be:

    wachin@netinst:~$ source .venv/bin/activate
    (.venv) wachin@netinst:ruta-a-el-codigo-a-usar $

and there you will be able to run a script, for example:

    wachin@netinst:~$ source .venv/bin/activate
    (.venv) wachin@netinst:ruta-a-el-codigo-a-usar $ python3 mi-script.py

## Deactivate the virtual environment

when you no longer need it, put:

    deactivate

**Note:** Programs that depend on pip packages do not work if their virtual environment is not activated.

# Script to test VENV

Now let's create a Python script to test, by means of the requests package, whether the VENV virtual environment works correctly; the code is the following:

    import requests

    def check_requests():
        try:
            response = requests.get('https://jsonplaceholder.typicode.com/todos/1')
            if response.status_code == 200:
                print("El paquete 'requests' está instalado y funciona correctamente.")
                print("Respuesta del servidor:")
                print(response.json())
            else:
                print("El paquete 'requests' está instalado, pero hubo un problema con la solicitud.")
        except Exception as e:
            print("Ocurrió un error:", e)

    if __name__ == "__main__":
        check_requests()

for example, the script should have a name like the following:

**test_venv.py**

in this case save it inside the .venv directory, since I make this tutorial for a friend who had to put a Python script inside the Python virtual folder (if you wish, you can see the hidden files from your file manager with Ctrl + H), so:

    cd .venv

also then put ls to see the files present there:

    (.venv) wachin@netinst:~$ cd .venv
    (.venv) wachin@netinst:~/.venv$ ls
    bin  include  lib  pyvenv.cfg

to create and save it use nano, put it like this:

    nano test_venv.py

and there paste the code, and save it with Ctrl + O, then Enter and Ctrl + X to exit. If you need a tutorial on how to use nano see: https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-usar-nano-en-linux.html or you can use vi

then put ls and you will see it there, for example:

    (.venv) wachin@netinst:~/.venv$ ls
    bin  include  lib  pyvenv.cfg  test_venv.py

## What the script does:

  * Imports the **requests** module.
  * Defines a **check_requests** function that makes a GET request to a test endpoint (**https://jsonplaceholder.typicode.com/todos/1**).
  * Checks whether the request was successful (status code 200).
  * Prints a message confirming that the **requests** package is installed and working correctly.
  * Prints the JSON response obtained from the server so you can see that the request was made correctly.
  * Handles any exception that may occur during the request.

If the **requests** package is correctly installed and there are no internet connection problems, you should see a message indicating that it is working, along with the data obtained from the request.

So to run it I put in the terminal:

    python3 test_venv.py

of course you must understand the place where we are located; well here I put everything:

    (.venv) wachin@netinst:~/.venv$ python3 test_venv.py
    El paquete 'requests' está instalado y funciona correctamente.
    Respuesta del servidor:
    {'userId': 1, 'id': 1, 'title': 'delectus aut autem', 'completed': False}
    (.venv) wachin@netinst:~/.venv$

It works fine.

# BASH script to open the virtual environment if the PYTHON script code is in .venv

If you, as in this example with these instructions, for some reason must have your Python script in your home/user inside the hidden folder:

.venv

**Note:** the full path from the Linux root is: /home/wachin/.venv where wachin is my username.

which in this case is called:

test_venv.py

that is, altogether it would be like this:

/home/wachin/.venv/test_venv.py

we can easily access it from a **BASH** script from HOME, for example:

/home/wachin/venv_home_launcher.sh

Deactivate the virtual environment if you had it activated; put in your HOME:

    deactivate

that is, like this:

    (.venv) wachin@netinst:~$ deactivate
    wachin@netinst:~$

Create it with the following content, copy it:

    #! /bin/bash

    # Activate the virtual environment
    source .venv/bin/activate

    # Change to the directory containing the Python script
    cd .venv

    # Run the Python script
    python3 test_venv.py

Save this script with, for example, the name (if you wish you can give it another name):

    wachin@netinst:~$ nano venv_home_launcher.sh

and there paste the code, and save it with Ctrl + O, then Enter and Ctrl + X to exit.

and from a terminal opened in HOME launch it like this:

    bash ./venv_home_launcher.sh

thus you will manage to make it work:

    wachin@netinst:~$ bash ./venv_home_launcher.sh
    El paquete 'requests' está instalado y funciona correctamente.
    Respuesta del servidor:
    {'userId': 1, 'id': 1, 'title': 'delectus aut autem', 'completed': False}

# Bash script to open the VENV virtual environment from anywhere the Python script is (but it has no option to deactivate VENV)

If you have your Python script that depends on a pip package to work and you have it, for example, in **Documentos**, for this example let's use the one already made; here I show you the place where I have it:

    wachin@netinst:~/Documentos$ tree
    .
    ├── e-Sword
    │   ├── Bookmarks.lstx
    │   ├── journal.jnlx
    │   ├── markup.ovlx
    │   ├── study.notx
    │   └── topic.topx
    ├── FeatherNotes
    │   └── 2024-07-15-wachi.fnx
    └── test_venv.py

    3 directories, 7 files

I navigate to where I want to create the bash script, in this case:

    wachin@netinst:~$ cd Documentos
    wachin@netinst:~/Documentos$

and put the following and press Enter:

    wachin@netinst:~/Documentos$ nano venv_dir_launcher.sh

**Note:** In addition, you can open a terminal right where your Python script is from your file manager instead of doing that from the terminal.

copy the following content:

    #! /bin/bash

    # Si su programa en python usa algun paquete desde
    # pip, esta es la manera de lanzarlo rapidamente
    # Pon este script en cualquier lugar donde está
    # programa en python
    # Activate the virtual environment
    source $HOME/.venv/bin/activate

    # Automáticamente se redigirá a este lugar desde
    # la activación de .venv
    # Run the Python script
    python3 test_venv.py

and there paste the code, and save it with Ctrl + O, then Enter and Ctrl + X to exit.

## Set execution permissions from the file manager

Give this script execution permissions; it can be from the file manager with a right click and clicking the permissions tab, marking it as executable

## Set execution permissions from the terminal

To grant execution permissions to a script on Linux from the terminal, you can use the **chmod** command. Here you have two common options:

  1. **Using the parameter** +x**:**
  2. To assign execution permissions to the **venv_dir_launcher.sh** file, run:

    $ chmod +x venv_dir_launcher.sh

    This will allow the file to be executed.

  1. **Assigning numeric values:**
  2. If you prefer to assign specific permissions, you can use numeric values. For example, to give execution permissions to the owner user and only read permissions to the group and guest:

    $ chmod 0755 venv_dir_launcher.sh

    In this case, the **0** indicates that no permissions are assigned to the group and guest.

You can verify the permissions with **ls -la venv_dir_launcher.sh**.

Well, with this we have created the bash script next to the Python script; I can verify it with ls:

To run it you must not be using venv; deactivate it if you had it activated:

    deactivate

here I show you the example:

    (.venv) wachin@netinst:~$ deactivate
    wachin@netinst:~$

and I navigate to the place where the script is or I open a terminal there, example for this case:

    wachin@netinst:~$ cd Documentos
    wachin@netinst:~/Documentos$ ls
    e-Sword  FeatherNotes  test_venv.py

and there run it by opening a terminal there and putting:

    bash ./venv_dir_launcher.sh

with that it will run.

### How do I use it with my script

For your .py script, open it with nano or with a text editor and change the line:

    #! /bin/bash

    # Si su programa en python usa algun paquete desde
    # pip, esta es la manera de lanzarlo rapidamente
    # Pon este script en cualquier lugar donde está
    # programa en python
    # Activate the virtual environment
    source $HOME/.venv/bin/activate

    # Automáticamente se redigirá a este lugar desde
    # la activación de .venv
    # Run the Python script
    python3 test_venv.py

for the name of your Python script, for example:

    #! /bin/bash

    # Si su programa en python usa algun paquete desde
    # pip, esta es la manera de lanzarlo rapidamente
    # Pon este script en cualquier lugar donde está
    # programa en python
    # Activate the virtual environment
    source $HOME/.venv/bin/activate

    # Automáticamente se redigirá a este lugar desde
    # la activación de .venv
    # Run the Python script
    python3 su_script.py

and save the bash script

# Bash script to open the VENV virtual environment from anywhere the Python script is, with an option to deactivate VENV

The following script does have an option to deactivate VENV using Konsole; it is made to use the script

test_venv.py:

used previously:

    #!/bin/bash

    # Este script abre una nueva ventana de Konsole, activa un entorno virtual de Python,
    # ejecuta un script de Python y luego permite al usuario desactivar el entorno antes de cerrar.

    # Abre una nueva ventana de Konsole y ejecuta los siguientes comandos en ella
    konsole --noclose -e bash -c '
        # El comando **konsole --noclose -e bash -c** es una instrucción para abrir una
        # nueva ventana de Konsole (el emulador de terminal usado en entornos KDE)
        # con ciertas opciones específicas. Vamos a desglosarlo parte por parte:
        # **konsole** : Este es el comando básico para abrir una nueva ventana de Konsole.
        # **--noclose** : Esta opción le dice a Konsole que no cierre la ventana automáticamente
        # cuando el comando que se está ejecutando termine. Normalmente, si abres Konsole
        # para ejecutar un comando específico, la ventana se cerraría cuando ese comando
        # terminara. Con **--noclose** , la ventana permanece abierta.
        # **-e** : Esta opción significa "ejecutar". Le dice a Konsole que debe ejecutar el
        # comando que viene a continuación.
        # **bash** : Este es el nombre del shell que queremos usar. Bash es uno de los shells
        # más comunes en sistemas Unix y Linux.
        # **-c** : Esta es una opción para bash que significa "comando". Le dice a bash que
        # debe ejecutar el comando que viene a continuación como una cadena de texto.
        # Entonces, cuando pones todo junto: **konsole --noclose -e bash -c '...'**
        # Significa: "Abre una nueva ventana de Konsole, no la cierres automáticamente
        # cuando termine, y ejecuta el siguiente comando usando bash".
        # Todo lo que va dentro de las comillas simples **'...'** después de **-c** es el
        # comando (o serie de comandos) que se ejecutará en esa nueva ventana de Konsole.
        # Este enfoque nos permite abrir una nueva ventana de Konsole y ejecutar una serie
        # de comandos en ella, manteniendo la ventana abierta hasta que decidamos cerrarla
        # explícitamente (en nuestro caso, usando qdbus al final del script).

        # Muestra un mensaje indicando que se está activando el entorno virtual
        echo "Activando el entorno virtual..."

        # Activa el entorno virtual de Python
        source $HOME/.venv/bin/activate

        # Confirma que el entorno virtual ha sido activado
        echo "Entorno virtual activado."

        # Anuncia que se va a ejecutar el script de Python
        echo "Ejecutando test_venv.py..."

        # Ejecuta el script de Python
        python3 test_venv.py

        # Confirma que el script ha terminado de ejecutarse
        echo "Ejecución de test_venv.py completada."

        # Deja una línea en blanco para mejor legibilidad
        echo ""

        # Explica al usuario sus opciones
        echo "El entorno virtual sigue activo. Para desactivarlo, escribe \"deactivate\" y presiona Enter."
        echo "Para salir sin desactivar, simplemente presiona Enter."
        echo ""

        # Espera la entrada del usuario
        read -p "> " user_input

        # Si el usuario escribe "deactivate", desactiva el entorno virtual
        if [ "$user_input" = "deactivate" ]; then
            deactivate
            echo "Entorno virtual desactivado."
        fi

        # Indica al usuario cómo cerrar la ventana
        echo "Presiona Enter para cerrar esta ventana."
        read

        # Obtiene el ID del proceso de Konsole
        konsole_pid=$PPID

        # Usa qdbus para enviar un comando de cierre a la ventana de Konsole
        qdbus org.kde.konsole-$konsole_pid /konsole/MainWindow_1 org.qtproject.Qt.QWidget.close
    ' -p tabtitle=PFSLE  # Establece el título de la pestaña como "PFSLE"

this is the content of the powerful script.

## Usage Manual: Python Virtual Environment Script

This manual explains how to use the **open-venv-environment.sh** script to work with a Python virtual environment.

## What does this script do?

This script automates the following steps: 1. It opens a new terminal window (Konsole). 2. It activates a Python virtual environment. 3. It runs a Python script called **test_venv.py**. 4. It gives you the option to deactivate the virtual environment. 5. It automatically closes the terminal window.

## Prerequisites

Before using this script, make sure that: 1. You have Konsole installed (it comes by default on KDE systems). 2. You have a Python virtual environment created in **$HOME/.venv**. 3. A **test_venv.py** file exists in the directory from where you run the script.

## How to use the script

  1. Open a terminal.
  2. Navigate to the directory where the script is located.
  3. Make sure the script has execution permissions:   

         chmod +x open-venv-environment.sh

  4. Run the script:   

         ./open-venv-environment.sh

## What to expect

  1. A new Konsole window will open with the title "PFSLE".
  2. You will see messages indicating that the virtual environment is being activated and **test_venv.py** is being run.
  3. After **test_venv.py** finishes, you will be given the option to deactivate the virtual environment.
  4. If you want to deactivate it, write **deactivate** and press Enter.
  5. If you do not want to deactivate it, simply press Enter.
  6. Press Enter once more to close the Konsole window.

## Troubleshooting

  * If the window does not close automatically, you can close it manually.
  * If **test_venv.py** does not run, make sure it exists in the correct directory.
  * If the virtual environment does not activate, verify that it exists in **$HOME/.venv**.

## Customization

You can modify the script to: - Change the location of the virtual environment (if they use a different virtual environment name than the one I use: .venv, you can change that in the script) - Run a different Python script so they can use it for their Python scripts; just change in the script the three lines that contain: test_venv.py for the name of your script; you can do it with Ctrl + F to find the word, or even also use your text editor's replace option. - Change the title of the Konsole tab.

To make these changes, edit the **open-venv-environment.sh** file with a text editor.

God bless you

## References

Python Software Foundation. (2023). The Python Standard Library: venv. Retrieved from <https://docs.python.org/3/library/venv.html.>

Kenneth Reitz & Python Software Foundation. (2023). Requests: HTTP for Humans. Retrieved from <https://docs.python-requests.org/en/latest/>

How to determine if Python is running inside a virtualenv? <https://stackoverflow.com/questions/1871549/how-to-determine-if-python-is-running-inside-a-virtualenv>

Issues using the Python Plugin with a Virtual Environment (venv) <https://discourse.orthanc-server.org/t/issues-using-the-python-plugin-with-a-virtual-environment-venv/4258>

Python Virtual Environments: A Primer <https://realpython.com/python-virtual-environments-a-primer>/

Understanding Python virtual environments using venv and virtualenv <https://medium.com/@sukul.teradata/understanding-python-virtual-environments-using-venv-and-virtualenv-283f37d24b13>
