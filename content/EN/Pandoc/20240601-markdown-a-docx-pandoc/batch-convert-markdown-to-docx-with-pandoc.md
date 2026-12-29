---
description: "Two Pandoc methods to batch convert Markdown .md files to .docx from the Linux terminal: a for loop and the find command."
tags:
  - pandoc
  - markdown
  - docx
  - command line
  - batch conversion
alternate: ES/Pandoc/20240601-markdown-a-docx-pandoc/conversion-por-lotes
---
# Batch convert Markdown .md files to .docx with Pandoc from the Linux command line

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/convertir-por-lotes-archivos-markdown-md-a-docx-con-pandoc.html

---

There are two main methods to batch convert (in bulk) Markdown .md files to .docx (Microsoft Office Word documents) with Pandoc from the Linux command line:

**1. Using a loop:**

This method iterates through each .md file in a directory and converts it individually.

    for file in *.md; do pandoc -t docx "$file" -o "${file%.md}.docx"; done

Copy

Screenshot:

![](images/image_001.webp)

**Explanation:**

  * `for file in *.md` - Loops over all files with the .md extension in the current directory.
  * `pandoc -t docx "$file"` - Converts the current file (`$file`) to docx format using the `-t docx` option.
  * `-o "${file%.md}.docx"` - Sets the output file name.
  * `"${file%.md}"` removes the .md extension from the original file name.
  * `.docx` adds the .docx extension for the output file.

**2. Using the `find` command:**

This method uses the `find` command to locate all .md files and runs pandoc on each of them.

    find . -name "*.md" -exec pandoc -t docx {} -o {}.docx \;

Copy

**Explanation:**

  * `find . -name "*.md"` - Searches for all files named *.md in the current directory (`.`) and its subdirectories.
  * `-exec pandoc -t docx {} -o {}.docx \;` - Runs the following command for each file found:
  * `pandoc -t docx {}` - Converts the current file (`{}`) to docx format.
  * `-o {}.docx` - Saves the output file with the same name as the original file, replacing the extension with .docx.

**Important notes:**

  * Make sure you have Pandoc installed on your system. Usually, you can install it with your package manager (for example, `sudo apt install pandoc` for Debian/Ubuntu).
  * These commands will overwrite any existing file with the same name and the .docx extension. Consider adding a backup step if necessary (once converted, take them out of there)
  * You can modify these commands to specify a different output directory by changing the `-o` option.

Both methods achieve the same result, choose the one that seems most readable to you.

God bless you

## References

  * **Pandoc website:** <https://www.pandoc.org/>
  * **Pandoc user guide:** <https://pandoc.org/getting-started.html>
  * **Sustainable writing in plain text using Pandoc and Markdown:** <https://programminghistorian.org/es/lecciones/escritura-sostenible-usando-pandoc-y-markdown.html>
  * **Convert from Markdown to docx and to LaTeX with Pandoc:** <https://maciaschain.gitlab.io/gnutas/pandoc-docx.html>
  * **Convert Obsidian Markdowns to MS Word, Power Point - Pandoc:** <https://unclesnote.com/es/240108111119/convert_obsidian_md_to_docx_pptx_pandoc>
  * **Stack Overflow:** <https://stackoverflow.com/questions/tagged/pandoc>
  * **Pandoc GitHub repository:** <https://github.com/jgm/pandoc>
