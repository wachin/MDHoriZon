---
description: "PROBLEM.-- I have a folder that contains the content of a folder of files from the qt creator help, I want to convert each file to markdown…"
tags:
  - debian
  - ubuntu
  - linux
  - qt
alternate: ES/PDF/20260420-convertir-archivos-html-de-ayuda-en-Linux-en-pdf/html-a-md-a-docx-a-pdf
---

# Convert HTML program help to MD and then to DOCX and PDF

**PROBLEM.--** I have a folder that contains the content of a folder of files from the qt creator help, I want to convert each file to markdown, but there are several files that use the images that are inside an "images" folder, so when creating each markdown file, if the original html had a path that loaded an image from "images", it will have to recreate it so that it loads and the image can be seen

**SOLUTION.-** This script will go through the folder, convert each `.html` file to `.md` and keep the links to the images as you requested.

## Prerequisites

You need to have Python installed. In addition, you need to install a very useful library called `python3-html2text` that handles the conversion.

This package is in Debian, Ubuntu

[packages.debian.org/python3-html2text](https://packages.debian.org/python3-html2text)

[packages.ubuntu.com/python3-html2text](https://packages.ubuntu.com/python3-html2text)

Open your terminal or command console and run:

```bash
sudo apt install python3-html2text
```

For people who use this script on Windows you can use it like this:

```bash
pip install html2text
```

## The Conversion Script

Copy the following code into a file called `convertir_html_a_md.py` and place it in the **same folder** where you have all your `.html` files and the `images` folder.

```python
import os
import html2text

def convertir_html_a_markdown(directorio):
    # We configure the converter
    h = html2text.HTML2Text()

    # Important options so that the conversion looks good
    h.ignore_links = False       # Do not ignore links
    h.ignore_images = False      # Do not ignore images (key for your request)
    h.body_width = 0             # 0 means it will not wrap lines automatically
    h.unicode_snob = True        # Correct handling of special characters (accents, etc.)
    h.skip_internal_links = False

    print(f"Escaneando directorio: {directorio}")

    # We go through all the files in the current directory
    for filename in os.listdir(directorio):
        # We process only if it is an .html file
        if filename.lower().endswith(".html"):
            ruta_html = os.path.join(directorio, filename)

            # We define the markdown file name (e.g.: archivo.html -> archivo.md)
            filename_md = os.path.splitext(filename)[0] + ".md"
            ruta_md = os.path.join(directorio, filename_md)

            print(f"Convirtiendo: {filename} -> {filename_md}")

            try:
                # We read the original HTML content
                with open(ruta_html, 'r', encoding='utf-8') as f:
                    contenido_html = f.read()

                # We convert the HTML content to Markdown
                contenido_md = h.handle(contenido_html)

                # We save the new Markdown file
                with open(ruta_md, 'w', encoding='utf-8') as f:
                    f.write(contenido_md)

            except Exception as e:
                print(f"Error al procesar {filename}: {e}")

    print("\n¡Conversión finalizada!")

if __name__ == "__main__":
    # We get the path of the directory where the script is running
    directorio_actual = os.getcwd()
    convertir_html_a_markdown(directorio_actual)
```

## How this works with images

You asked: *"If the original html had a path that loaded an image from 'images' then it will have to recreate it so that it loads"*.

The `html2text` library does this automatically:
1.  If in the original HTML there is: `<img src="images/arrow_bc.png" ...>`
2.  The script will generate in the Markdown: `
![...](images/arrow_bc.png)
`

**Important:** For the images to be displayed correctly when opening the `.md` files:
1.  You must leave the new `.md` files in the **same folder** where the `.html` files were (root).
2.  You must not move or rename the `images` folder.

## Quick instructions

1.  Save the code above as `convertir.py` in the Qt Creator help folder.
2.  Open a terminal in that folder.
3.  Run: `python convertir.py`
4.  You will see how the `.md` files are generated one by one, preserving the references to the `images` folder.

---


# Convert the .md files to .docx including the images from the "images" folder

To convert from Markdown (`.md`) to Word (`.docx`) and **embed the images** inside the document, we will use the standard **Pandoc** tool and a Python script that invokes the command directly, forcing the correct path for the data.

## Step 1: Install Pandoc and Pandoc-data on the system

You need to install the base "Pandoc" tool and its essential data files. Open your terminal and run:

```bash
sudo apt update
sudo apt install pandoc pandoc-data
```

## Step 2: The Conversion Script

This script uses `subprocess` to call `pandoc` directly. It is the most reliable way to avoid path errors on Linux.

Create a new file called `convertir_md_a_docx.py` in the same folder where you have your `.md` files and the `images` folder, and paste the following code:

```python
import os
import subprocess

def convertir_md_a_docx(directorio):
    # The path that you confirmed exists and has the [Content_Types].xml file
    ruta_datos_pandoc = '/usr/share/pandoc'

    print(f"Iniciando conversión en: {directorio}")
    print(f"Usando datos de Pandoc en: {ruta_datos_pandoc}\n")

    # We go through the files
    for filename in os.listdir(directorio):
        if filename.lower().endswith(".md"):
            ruta_md = os.path.join(directorio, filename)
            filename_docx = os.path.splitext(filename)[0] + ".docx"
            ruta_docx = os.path.join(directorio, filename_docx)

            if os.path.exists(ruta_docx):
                print(f"Omitiendo (ya existe): {filename_docx}")
                continue

            print(f"Convirtiendo: {filename} -> {filename_docx}")

            try:
                # We run the system 'pandoc' command directly.
                # --data-dir: tells pandoc where to look for its templates (fixes the XML error).
                # -f markdown: input format.
                # -t docx: output format.
                command = [
                    'pandoc',
                    '-f', 'markdown',
                    '-t', 'docx',
                    '--data-dir', ruta_datos_pandoc,
                    ruta_md,
                    '-o', ruta_docx
                ]

                # We run the command
                subprocess.run(command, check=True)

            except subprocess.CalledProcessError as e:
                print(f"Error al convertir {filename}: Pandoc falló con código {e.returncode}")
            except Exception as e:
                print(f"Error inesperado con {filename}: {e}")

    print("\n¡Proceso terminado!")

if __name__ == "__main__":
    directorio_actual = os.getcwd()
    convertir_md_a_docx(directorio_actual)
```

### How this script works with images

When using `subprocess` to call the `pandoc` binary:
1.  Pandoc reads your `.md` file.
2.  It finds image references like `
![texto](images/imagen.png)
`.
3.  It looks for the `images` folder in the current directory.
4.  It converts the image to a format compatible with Word and physically embeds it inside the `.docx` file.

The `--data-dir /usr/share/pandoc` argument is crucial. It tells Pandoc where to find the base `docx` template, avoiding the `Content_Types.xml` error that occurs when the library does not know where to look for these system files.

## Final instructions

1.  Make sure you have the `images` folder in the same place as the `.md` files.
2.  Make sure you have installed the `pandoc-data` package.
3.  Run the script:

```bash
python3 convertir_a_docx.py
```

The result will be independent `.docx` files that contain the text and images ready to use in LibreOffice Writer, Microsoft Word, etc.

And after converting them I recommend moving them out of there and putting them in a folder; to do this the easiest is in the file manager to click on Type and they will be sorted by Type and there you can select and copy them all.

---

# Use FFmulticonverter to convert all DOCX files to PDF

FFmulticonverter in the "Documents" tab has the option to convert to pdf, and it will use LibreOffice for that

You must install FFmulticonverter, see the following entry:

[https://facilitarelsoftwarelibre.blogspot.com/2020/10/como-instalar-ffmulticonverter-18-en-mx.html](https://facilitarelsoftwarelibre.blogspot.com/2020/10/como-instalar-ffmulticonverter-18-en-mx.html)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5jz7MEBUHXjmTGyUgAod29t1YOYyYiDhkiCwaKhU52AQSpppgSAUIN-6pE7EvqdmckMb90eD6gelcVexnOUm3YqlOOjmk4VayiOQcNLcxiZ7Wk9DiHEW53wriTtbQNVKYWZ_6SkOwNNBkNCR0Wo3HxsCUdbWWL98xLv8eYxiJbV0vE7D07fTBm2_OYxI/s794/usar%20FFmulticonverter%20para%20convertir%20los%20archivos%20docx%20a%20pdf.png)

then once installed click on the "Add" button and look for the folder where the DOCX files are, and look for an "Output Folder" so that all the PDFs are there
