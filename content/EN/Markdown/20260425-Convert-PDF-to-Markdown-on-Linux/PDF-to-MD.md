---
description: "Using the installed packages ( , , ), you can convert a PDF to Markdown manually."
tags:
  - pdf
  - markdown
  - mx-linux
  - debian
alternate: ES/Markdown/20260425-Convertir-PDF-a-Markdown-en-Linux/PDF-a-MD
---

# Manual for converting PDF to Markdown on MX Linux 23 (Debian 12)

![](images/Portada.webp)

Using the installed packages (`pandoc`, `poppler-utils`, `python3-pypdf2`), you can convert a PDF to Markdown manually. The conversion extracts the text from the PDF and saves it as a Markdown file (which is plain text with possible basic formatting elements). Note: PDFs with images or complex layouts will not convert perfectly; only the text is extracted.

#### Option 1: Using `pdftotext` (recommended for simplicity)
`pdftotext` from `poppler-utils` extracts the text while preserving some layout.

1. Open a terminal.
2. Navigate to the directory where the PDF is: `cd /ruta/al/directorio`
3. Run: 

```bash
pdftotext -layout input.pdf output.md
```

   - Replace `input.pdf` with the name of your PDF and `output.md` with the name you want it to have.
   - `-layout` keeps some structure (spaces, line breaks).
4. The output.md file is created with the extracted text. Open it in an editor to verify/adjust.

Example: `pdftotext -layout documento.pdf documento.md`

#### Option 2: Using Python with `PyPDF2` (for more control)
`python3-pypdf2` allows extracting text via a Python script.

1. Create a Python script, for example `convert_pdf.py`:

```python
import PyPDF2

def pdf_to_md(pdf_path, md_path):
    with open(pdf_path, 'rb') as pdf_file:
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ''
        for page in pdf_reader.pages:
            text += page.extract_text() + '\n'
        with open(md_path, 'w') as md_file:
            md_file.write(text)

# Usage: pdf_to_md('input.pdf', 'output.md')
pdf_to_md('input.pdf', 'output.md')
```
   
2. In terminal: `python3 convert_pdf.py`
3. The output.md file is created. Edit it if you need to add Markdown formatting (such as `#` for headings).

#### Additional notes
- If the PDF has OCR or embedded text, it works better.
- For scanned PDFs, use tools such as `tesseract` (install with `sudo apt install tesseract-ocr`), but it requires more steps.
- If you need advanced Markdown formatting (tables, links), edit the extracted file manually.
- Try with a small PDF first to validate.
