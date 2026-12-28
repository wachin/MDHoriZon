---
description: "To use it on Linux you must use it as a deb or as an AppImage, see the following tutorials:"
tags:
  - vnote
  - markdown
  - linux
  - klatexformula
alternate: ES/VNote/20250812-VNote-Markdown/VNote-best_v2
---
# How to use VNote, the best free Markdown editor for me, on Linux + klatexformula (mathematical and scientific formulas) + Tutorial

![](images/Portada.webp)

To use it on Linux you must use it as a deb or as an AppImage, see the following tutorials:

**VNote deb packages for MX Linux 21 32 and 64 bits + How to build it from source code**  
[https://facilitarelsoftwarelibre.blogspot.com/2022/07/vnote-for-mx-linux-deb-package.html](https://facilitarelsoftwarelibre.blogspot.com/2022/07/vnote-for-mx-linux-deb-package.html)

**Download and run VNote AppImage free markdown editor and make it work on Debian, Ubuntu, MX Linux, Mint, etc**  
[https://facilitarelsoftwarelibre.blogspot.com/2025/05/como-descargar-vnote-editor-de-markdown-y-hacerlo-funcionar-en-linux-debian-mx-ubuntu-mint-con-manual.html](https://facilitarelsoftwarelibre.blogspot.com/2025/05/como-descargar-vnote-editor-de-markdown-y-hacerlo-funcionar-en-linux-debian-mx-ubuntu-mint-con-manual.html)


# User manual
As of 2025 the program is available in English and not in Spanish; here are some instructions for use: 

## **How to open a markdown file with VNote AppImage**

I like to put all Linux AppImage portable programs in a single place, in a folder called:

🗀 AppsLinux

for example there I put a 64-bit version of VNote:

/home/wachin/AppsLinux/VNote-3.18.2-linux-x64.AppImage

I right-click it and click Properties and click the "Permissions" tab and mark it as executable (if it was already marked that way, skip it), then I double-click it and open VNote. And so that a file always opens in the Linux file manager with a right click, for example with Thunar:

### Configure Thunar to always open .md markdown files 

For Thunar we need to right-click a markdown file and click "Properties" and in "Open With.." click "Other Application" and click "Use a custom command" and on the right click the "Browse" button and there find the place where the AppImage is and select it and click it and click "Open" and click "OK". And if it does not work the first time, try again and it will work the second time or after restarting the operating system

## **How to open a markdown file with VNote .deb package**

This part is only for the deb package that I have compiled; to open a markdown file with VNote 3.13.1, you must right-click and open with VNote. The following image is from the Thunar File Manager:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgKUxKLEs87trAOie3pzF6WylirIN5j79zApJlEcB9oogx9uARUpMz6-bvnZK_x0wErweKHt7c64G5EXucLJwT-poBmkViMotpaavuEBNWFE73QMOrKO-QI9xmSW3e1mb1P2lQYwQbIIuBPf0EgPGYJjUQYM4RYCvliUis0tSszShwBHrmvYOxgL3iH=s16000)

## How to edit markdown in VNote (Reading / Editing Modes)

To edit a file, click the pencil button:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjYW0zKvxwnQX7GE7QhNasO80heKmNSXeR6cqckxQvKLRohV1FD0gY_zvNbWkBu6X6I5bVS48LPR41iuBhgbRL7Nu-GPC0-GYTGvnSYEph8snDvDp1Ch_obNO68BGZp7xyfRgDTVY6QegdLTarLjMwXB1FhMCvOvB0UD8QFL9Dly5EsZw6k46AJQTZb=s16000)

## VNote generates bookmarks
This program generates bookmarks from your headings:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhdfelfARl4tEh2SbPFqzUBMYZQfy8ZGlYAuB-c8e7CMqK95F49-GI9E6ZfDOYxIpk6V5_dYpNp4Zu7NwUWRA-_q1QAijv7iQxRd5EOETyMGPi1SnoaoxlsWSyJhIbIva8moExOlhvq-gMAWtKPc3nyBT0aPRGDkEiXKLKdIh6nn3Ls9mIq1eyyDYAS=s16000)

## How to insert headings
The headings are in the H1 button:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgrXiFGJv7DNpY3LiF4cnoMq99V_TqJFH0tvfz6YTAPKarmOrBT_lsZf-6dgBSj_JAj3_Tz5ixfiu9WSIUOe8FLbKhLOppfZrZnNOuaQ85uoxopZOR1pVQW_LS9SEkV6ODN0fTGjUhvVIPSj7oEUToZ5gF3PlKeTRGgxmbFB4QZvdiRFzKLveb-5iu9=s16000)

## How to insert images
To insert an image into a README.md file for a Github project, you can drag and drop:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiB6LWNAq6uwKXMFUTjxZ-4X5Vs6AR5nZHQH5rBzn5WPhXZXIk0zpXHSpXH8OXGgunuNOw0fljEOaf7FCEpSQsrW7Bluae7WusJjuvByllbkygFWL4Z4Z5QRn-pa9H7jcQmAR2YcMESxU5WO_eSJ5lb4fgTyHU8iAq798O3UY4Ao22pqSm809UczmHt=s16000)

(an image can be inserted in any markdown file)

then double-click to insert as "Insert As Image", giving it two clicks:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjip_0YOnsGLo6SBPo3G8mpxYDTsOwK1sDckBhKVMCLL85KbpGktN3wPsJmDHbn36COPWSA2HARHlIydTonUZTaZo4ZxC4y_Lz1zTeOdIVblE1E-cqdf5yblz3k8kBRdKd8Lr9maT6pB_ZX_b7JjsIoyzlBfrogHqK10xeyQaZEOkcALdn8Tiiie2yI=s16000)

and I generally delete the "Title" section (but if you need it, leave it):

![](https://blogger.googleusercontent.com/img/a/AVvXsEjQ-4_GO_cfMO5VcASuVAw0fyiFdB2zq0K795xSsquT-tofJaRNggY1sCtGuUR0GAkeNzCE_3rzDSIwtBeGMDpXegaGN0WksVZ2FdpX4f55Yf1d6XvA2UPkRJrGrWgX12bLo94tUvCYy4mnUCTjzl9Ts-RUuZjiZZdJm5bFjgxRmnjuyFh04QAOYcAd=s16000)

### Insert image links

You can click an image that is on your blog, or on some website on a web page, right-click it (or also one that you have uploaded to some image hosting site) and copy the link in the browser, and then paste it into VNote and you must click on:

- Insert As Relative Image Link

---


### Insert diagrams, charts and complex visualizations Mermaid

Mermaid is a JavaScript-based tool that allows you to create complex diagrams, charts and visualizations using simple text and Markdown-inspired syntax. It makes technical documentation and "documentation as code" easier, since it allows you to generate, edit and version diagrams (flows, sequences, classes) easily on platforms such as GitHub, Obsidian or Notion

Very important! For the editor to recognize the code and draw the chart, you must always put the **mermaid tag** immediately after opening the **three backticks** (```). If you only put the backticks without the tag, the program will think it is a normal text code block and will not show the diagram. 

**How do I type the three backticks (```)? **On Spanish keyboards there are two accent keys, but only one works; check your keyboard, it depends on how it is:

-   **Do not use** the normal accent key (`` ´ ``)
-   **Use** the backtick key (`` ` ``)
-   Simply press that key and then the spacebar, do it three times in the same sequence (without pressing Shift), type `mermaid`, and at the end close it with 3 more backticks

**Mermaid syntax example (Flowchart):**

~~~
```mermaid
graph TD
    A[Inicio] --> B{¿Es funcional?}
    B -- Sí --> C[Publicar]
    B -- No --> D[Corregir]
    D --> B
```
~~~

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiEPqMbydb0PSCn5tuzyY2o8snM3lXk4_q5xaO_rOaHWpVKHJplFm2gnUtk8gLkOYv3PTA-FN6hpQREAQA0JEfeluyWicxbrl0OJyYObu208pJB2ozVV4WntPra0J3EUjjDLNYdChFWMsnLZrEp7cKdBraKemVLgSPuIhpaHMbasJsWkMA81drhGx7Xx6E/s382/ejemplo-de-imagen-de-graficos-mermaid.png)

---

## VNote renders code boxes

The good thing about VNote is that in editing mode the code boxes look nice:

![](https://blogger.googleusercontent.com/img/a/AVvXsEj3iDtWPlrHNeDegII7otPDVjHfUZuZNt3G6B5mY2cWRLiiONGSTqp8pfX8RLQspaljzFo6UrsTrZkDqOdsycsYND_MhJDEsyZS_OXdZLNCZjdpua8XLDJc8EDkqHlvPom4SVk9rSVAN0xrkbWhP8tSlsm_VPSi09vP1JDiEcF_01BIERIfl2zNaMTg=s16000)

and the best thing is that we do not have to do anything else for them to appear on GitHub once you have pushed, because they will appear, example:

[https://github.com/wachin/Facilitar-el-Software-Libre/blob/main/Tutoriales/vnote/How%20to%20build%20VNote%20from%20source/how%20to%20build%20vnote%20-%20vnote%20help.md](https://github.com/wachin/Facilitar-el-Software-Libre/blob/main/Tutoriales/vnote/How%20to%20build%20VNote%20from%20source/how%20to%20build%20vnote%20-%20vnote%20help.md)

![](https://blogger.googleusercontent.com/img/a/AVvXsEipIcDlzGRijd7em2Qf6aM1Mlz5fsbeU5Legj1iq_gj2DqvCOdpiyMRkavRmBJQJzCsXfmWMbkU8IVbuxWAmkqXC20jKAEWajpgKAtlq91ZFOH9BccdZWf88ak3VfnOzI8KdwNIaa6pRG2T35ENzjuN1OofS4l9w9YFuuy5gGDdqbTY40Z9921ffK13=s16000)

---

## Inserting Mathematical Formulas 

In this program you can also insert mathematical formulas; if you know LaTeX you can write them directly and the formula will be shown above what you wrote, but since I do not know, you can use the following: 

**Visual Math Editor.-** Online 

**Online LaTeX Equation Editor.-** Online

**KLatexFormula.-** This is a program that is in the Linux repositories

and below are some tutorials to use them: 

### **Visual Math Editor - online** 
Go to the following address and click "Get started Now":

[http://visualmatheditor.equatheque.net/](http://visualmatheditor.equatheque.net/)

![](https://blogger.googleusercontent.com/img/a/AVvXsEgdFr0YM47iP-JhL3TMUn6NT9-VUnzhAYsAXNJxvUrq4HGUPMSmVYpflhShHrEdZKMKWFvNUoS2Z9vFgVnRhlx9I_2P62WoRRrTMV7Nem-LIP0phGQJpZG4JruL5kFdeaXBqNtv_FihPGsWYAorTTLRson7kjLAUc8HxX3-Tcqk0NmNgg39XqOWMEFI=s16000)

and write formulas in the editor; here as an example I am going to write one:

![](https://blogger.googleusercontent.com/img/a/AVvXsEh4KY05aDfK9tFS1ZVlYqYBac9KFtijUB3wlicpMLaNOMh5EHNMC7LfL_582hioGHAsrVzjKNvPEJdJWfmDNqgm_E51_kdUfwqvO_Gjc9Eupe3_YcaN5M_OofK9eR39nm-o6WooBpbrUCiGWoTBuAnOz9XyjcFlBUw8v9dE81AMvgSAEbXK2dT5A6na=s16000)

select the code obtained and copy it:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjd-zZJyyxIKAMWtCNb_yU-xsf1okNJmekXSWlWR3FsX6-9iheNwIvylaDejzPaL7kh14ybPLEdkwt3lKaMyXBOxx2NzK3sVC9dsfK98l2VSmtVlpyjMfMrLL78_0bA0-qEjjt-SddYcJ8VvINmn91AY0ZUxfk5ZAwLLTo0JRL28_lRqB5N5diDkhZv=s16000)

in VNote click the Math button:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgl53n0hSK8A0Hmbk02siJGxkdGu23R_FP-hfjZL9Lr5Ur37hbeVMXsoextki7YJk_IjBzHyKEhMLFE1y9h1Ci0u6zvUZPpZvPVVILVIoM4zUHzFZxk5zYiYoQtUdqAAz4WgwaxaQqhG178mk8K-mDQ7w4pMYbqOR6GNhNNiTv1_xtdUTZcv6TdhQic=s16000)

and since it stays in the middle, paste with Ctrl + V:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjrslPHRSukcxwGguJS-KG0Tw_WcxLenkre_9Ja5CXttRcy86B0BHQlg2iXVw9Ug8KVYhUiHQQTNuihaj1R-FXw73bmUGBbq0Ob56e5kqisZloy8J4q8v8UJaGxr43qoXX5tsYnHBoOJq52wT--k_imhvwlnRd0qObJ1C7z0QijGdaTifTJGUKoLxI8=s16000)


**Note:** VisualMathEditor can also be used offline according to http://visualmatheditor.equatheque.net/site/download.html I clicked it and it redirects me to: https://sourceforge.net/projects/visualasciimath/files/ and looking at the date I see the project is quite old, and opening the VisualMathEditor.html file with the web browser it does not run well, the editor parts do not appear.


#### Online LaTeX Equation Editor 
Go to the following page:

[https://editor.codecogs.com/ ](https://editor.codecogs.com/)

there I want to create a simple operation; in the image below, on the left arrow there is an icon to insert a fraction and on the right there, in the section where the ∪ icon is together with others that, when you move the cursor closer, also show mathematical operations such as multiplication:

![](https://blogger.googleusercontent.com/img/a/AVvXsEglo-ZkoU9Ccrx-DhOcmFClGMIpN-y4Rlz74S0aUnE6N-Ch_bV1YBEbgXALkIpGBXoj_qrtKxScV46V_76tLcy3yGvnTAdXd0KFItLCuOmhzL5aWPep4YEbXHg0-1g3shZCDXH-Ty7n8NZt5IVF-U5IUF42_ifylf1iteAZOIPkvFX-G_KN3EDJZ8Jb=s16000)

and once I have created the formula, I select it all and copy the code, with right-click and copy:

![](https://blogger.googleusercontent.com/img/a/AVvXsEixOgR_nWUZwb_w_PdjhcZe-BqYPCw77nLbRtygrnJFdS6SYm24K3GPf9PhVpwnuRwjWr3vdjqwZJq37OiIFfCL6K-n2unefmElAJQIiXFb_MSWt92_QduZtMJ4QiGvImk-2yKoB6S8_kW19YcGcCDAqqWkmqwJytkS8rxA_fENvzax_tbNcYvx0dku=s16000)

and I paste it into VNote:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgA2k7LGnhXa_GPGIytRECrpWDplMSFksTI3CrgOFxgyaYPcOmyVMfYpknMiQWManmXAIZyXLOknwMQ8mOQOLrABqq5JjeDyo_0-tbhTaQlJcFqPEPhHj2FpLSBd9q_rzx7E1-UA4Ekvq78el6kSnXdWose1dhWrZhKahgs2Rpr2ytIaioIY1xe-Mgu=s16000)

 it also has download options:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjGJ9w5KDdnrH-u_qBc4qAcpDOzxYWwBRtuhlWCBCpYHBxOrd-u5K17G789SQs_RiVCoqGgFhYDaEr5JeHBqCnj6TMZcdBUMb5Apn5iAsdY7Wj89KP8CbI2XhXB0gL9BrwG-AXzrejPXC13x4-gpmZCd2Q4sYmK62XrewV5zIpQUTJqYP897h2inTVv=s16000)

and possible settings. I also tested it on my Android phone and it looks very good, except that when typing numbers it puts one extra, but well, they will surely fix it at some point

Ah, when clicking on:

[https://editor.codecogs.com/purchase](https://editor.codecogs.com/purchase)

it says the free version has the following:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiHzGTZZ_2OhRyt0-sYE_Qd9uSw5POPISqYxL6GhhMma6gategeNT8ui8DsvMHIaUf9R5IuvCAP2YU1CErvzkWxtBTNY90m9JMrCJBCT3PcCiPekFLdd3fA0gT1FKwNRWO492ROtVOj_XsaaTDQA7wrUtKgSQf8dwek2OnO5vI0RLMnUn9SUfWAvxs9=s16000)


## KLatexFormula

**What is KLatexFormula?**

KLatexFormula is a free and open-source application designed to create mathematical and scientific formulas quickly and visually. Its great advantage is that it lets you take advantage of the powerful *LaTeX* engine to render equations, but without the need to write or compile a complete LaTeX document. 

Basically, it works like a bridge: you create or edit the formula using its graphical interface (ideal if you do not know the codes by heart, since it has palettes with hundreds of symbols) and the program lets you export that result in several formats:

*   **As LaTeX code:** To paste it directly into editors such as VNote.
*   **As a vector image (SVG):** To insert it into design programs such as Inkscape without losing quality.
*   **As an image (PNG) or document (PDF):** To drag and drop it or paste it into word processors such as WPS Office or LibreOffice.

In summary, it is the perfect tool for students, teachers or scientists who need to insert complex formulas into their text documents, presentations or Markdown files, making it as simple as copy and paste.

This program is cross-platform just like VNote; there are versions for Windows, MAC OS X, Linux:

[https://klatexformula.sourceforge.io/downloads](https://klatexformula.sourceforge.io/downloads) 

For Linux distributions it is in the repositories. 

On **MX Linux**, install it like this:

```bash
sudo apt install klatexformula texlive-science texlive-latex-extra
```

 look for the program among your programs and once open click the button:

Show Latex Symbols palete 

or also with F7

to insert formulas, for example algebra, click on:

**symbol category**

and click on:

**Delimiters and Accents**

![](https://blogger.googleusercontent.com/img/a/AVvXsEifZ_WcobAHpxtfHn-afUvKq5tFT_Sn8XoEgRld8vy1na4OTbJnTPiUl7EvR2XbWaW3lbzizdDy8WUL2U086Zw7_gJwXlCcrgzXMyDqJsmdmIkPtcElV_y9u0DIRgkkowEX8KRbCozdO0KLe3K-YZCQyT6IxtxS8Ne4zFxQ1e2uYSwPGc-jnG-bhz74=s16000)

there what I want to do is something simple, click on:

**fraction** 

![](https://blogger.googleusercontent.com/img/a/AVvXsEj_51Jqbi_I_X-8wUVJRJPxJCnH6hRNI6src4pEXnlh0V4xOSD4u2gvPZuewz011IEtlfC4MOpXfDFtMKdwTfMCrKHrhIhyy4kr6mCXy1BJzTMCTEdSkzkY6WfTXzSOqxkR2JsPtlIO1DeI70hkrnA3MujAE2kfqybsIEMc0nivjWfWazwBTogEkjGI=s16000)

and write the fraction values:

![](https://blogger.googleusercontent.com/img/a/AVvXsEg3YIO6mwlf85dYezByV6vhBHRe0juo4LaC-ZWyDh51gEAkaD7JtHnWPrlKyl14TXr7bRr839TpMc7IPUU3hTFog2c1kylemysOtcoBjiO-9WnmTuTWo-14wDaCBzIA207r7k43xGU1rtOFCviR8vhom5ci7A7ENoucVv1XuAfHwDHAeto0DF7sJ96X=s16000)

example:

twelve divided by three

![](https://blogger.googleusercontent.com/img/a/AVvXsEgYoBOgAu3u_Wgup74b1aUx_19jhn4yaMdazvdy6uP5YhhgKhjl2MRkoWGyEa-oCnLFHrnhGkj29M863QuPlb3Ep40PVETtCa2R96qzxpMYcjmK1yrgOnP7tgDLKHv3s4as75Gn8hyNMOxusETRe_YgGNfMDASndUulo_2L996E06BezB-KDzPiL19d=s16000)

and multiplied by four; for that in:

Choose symbols category

choose:

Relation Symbols

![](https://blogger.googleusercontent.com/img/a/AVvXsEiMDqGohjSpXj9OWmrDpMpmgN1ah_2O8uGUQxoUfpqMZjj-IA45miax24E1vFHJO4bJZQJo49qEtVoi1qEnS_REYIyFf5H5p6CAACVWh9sfZcHw3m2HqFm0Kfif3TH21dkxaC6FPQKgqY9XSS0QSBVrm8lzghwA-wC_fAYtAWCOgzHwtM65C-PIoFkt=s16000)

and there choose the multiplication symbol:

![](https://blogger.googleusercontent.com/img/a/AVvXsEii-PZ9h1NI0fLkI933lKptjfgcL6yMjsJdP7yuUKJ6hgtuS8ycCFkxYcU_qwM3eEO-8Mm4h1Xy-yT1s3x3AOKlR_BqN34TMVu5Ik7E4xmfZgcXWR-KDFLUXWSq_kblDlxxMdAssYepVK85hV5ZxbwfEMv3b-oiesw9MD6L9_FE2-B3XtXtWtitkH6c=s16000)

and I type the number four and equals on the keyboard and the result, which is 16 (I did that on a calculator):

![](https://blogger.googleusercontent.com/img/a/AVvXsEixkIcJUuweuGyUOBejUlOFFy3sDMGeRDM7rI1hDwzG1CoeQ47sY1p6Xslwepb8LKchkHHlM4Kt-1m5iI560_ZS1FCM8xMevfGpy6KwUy1RX82Rec7vvII_PaV5PQK0AAHro0pu8vNrYlu_g68JCiw-cbiq5c2_uvZ3w_IyOqD8VM3JJWFoGzvYvR4h=s16000)

now I select the code and copy it:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiDQr_nu7UUWYVSOmGu3NsdTzmXDFTNFoWubu8PwUaugDzB3RJdNEXmjOV1NGsYvjoQ8liKcNF-3hoZVnZIoOj1cCl081eU9k5GzXFrW5SImGXQZF1klb7cf-7aK7cHRuPn8ETmKPIKIwpXnCDlmtF2EjHKUenACY1sdaej_xQ1oVJqUJAVQ_BJgo3g=s16000)

and in VNote in the place where I want the formula to go, click the button:

Math

or:

Ctrl + .

and the dollar symbols appear:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhznRv7NmBb8Sx-J24Oq-K91DCeAQ6XsNzpXWE-RbL7Y-wn97pNxzZWOXfV1KpeENQohVQvZ69h1Qf4ZxXSwxI5Sv_hXBxbRXoefpj5woq_UZS8h3xRK2j3Bimll-vPEHviZ0YNyBfAQAvxmPG7fk0Gg7I3EhmK93wnNQvrxpoi0SIt1AoeKkw0GC9u=s16000)

and there paste the code with:

Ctrl + V

and it ends up like this: 

![](https://blogger.googleusercontent.com/img/a/AVvXsEiUd_jOeFPxqV19CY5FgceC97RR3bYJ-5d_QGaqU9FKxdjFq1iKR5fsI4R0IPH9NZ_kIJVjoGi4R0rDqWPm7h1IWlcUEyrgsf7sHiQAKEfu9tF5H1uV499QgH7OMUNOVnMlPUvDggVRv888Iah1-aWRgQdLQSspBs0wNxhhuDWKyBGJyocINhC7p8tq=s16000)


#### Exporting the formula in KLatexFormula to other formats (optional) 
also KLatexFormula can export the formula to some formats, for example:

* PNG
* SVG
* PDF

to do so, first you have to click the button

Run LaTeX

![](https://blogger.googleusercontent.com/img/a/AVvXsEjn3-rO3ogEYDAf-Jo4PTcHIm-qxZaHbaRCG4-_yuzBWd3eu_qhbvkuIEzY1igEZI8J6-jHcqrOfh7WX6jzdN1pHfb3DzPlwGEhD_OKmS8860Lv8pZpEbgtkKpnCJwYIMgg6hHQMpSKdWncndHbFFUzpJ3l8YQWF8_MhnHk_5GjW7tciXLNDxFV7Mrb=s16000)

and example exporting to PNG

![](https://blogger.googleusercontent.com/img/a/AVvXsEgpxhi_DALVQQRrUHVihqagRg8YaGvqLYEoY2DMXKPZyuxyf2DfPD5jEv8xZ965fpi7ou6dSg8ZKmCT3WNE5Y-5qr9-wqrBsU0s4SNTAnuzedA4ISGF2FiyZSZRef2DXPv-N32wZl4xjQTDuF6Uooc_lhDFNhLXBGK9STlBeMnvSSJcmUM_fyL_j3Fx=s16000)

and click on:

Copy

![](https://blogger.googleusercontent.com/img/a/AVvXsEjZQVgiPIT3bczS-uDVN4uGijbjKkyD9xP4wRPCBZJlfe2WGhbNn_A0vORBJY-bjvcEF8r03UTy4L-18YGdUZf9DmZeBaulFfS6jAmw8R2k7vthSOnUDLo8efnjjqjZDdNLrpQKVpgGb_fHUehM29X2K1jsZPvftdbdsuR_pct-Q0CJzAk9yCM8c3xx=s16000)

and then you can paste it, for example, into:

WPS Office

![](https://blogger.googleusercontent.com/img/a/AVvXsEjXdRkvGbSUpt04yMFQ_3tPF6EIlCIKYZte9E6IAU9Sdg7nPJgDNOiJLxZcBwZaIsI442a1biU7uYQiuSSy2DixeKh-5PWhc6Qqv9yHmJAgWK0FLfHLDNK6kfk60xbBzRBvMbW0exukFy64VuvmBhAoHRxGKCW8lC8E_19FVhWupPH_av-zLbaqZJ6L=s16000)


another example, exporting to SVG:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhxY-nbAReESW12Y9FH0OhkgH5OUGjrmxJpjVKuKcgRXNyMPJpUhWnB8i7uE4IufQduAylfFpDvkUR8SKCl9cfga7hB_5qCrrXKl-yfGbgGwv1NL6NWWNEPsjCA5DduIP5_m_RO9_2FMDiAF0dP08mntqPUFIBTY0nSOYvW88SNmLb1lbLWo92vL4Bs=s16000)

and you have to click Copy as before

and then paste it into Inkscape, and you can press the 4 key to maximize:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgobI_NEYsuW5mPEzPx-04cbEjYBoYir2-tEC5oO6rMJmVce6-RcLXh3wYms9tIDhIVecTQUUFYwco_87ob6isWcT_MQFV3Ikm-hF2Rk3Xo92Kk3nUg40QZBmkasmDR-6G6kZ1wDMTTqdmvL7dMq-9tp7BvKwIdboXEs7xdkbfw4um97G75mglG6p5f=s16000)

There we also see that there is a way to export to LibreOffice (although LibreOffice has its own tool for making formulas)

---

God bless you
