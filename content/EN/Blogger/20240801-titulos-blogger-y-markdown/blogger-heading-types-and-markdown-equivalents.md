---
description: "Mapping between Blogger post heading types (main heading, subtitle, paragraph) and their Markdown equivalents, with HTML examples and references."
tags:
  - blogger
  - markdown
  - html
  - headings
alternate: ES/Blogger/20240801-titulos-blogger-y-markdown/equivalencias
---
# What are the heading types in Blogger posts and their equivalence with Markdown

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/cuales-son-los-tipos-de-titulos-en-las.html

---

They are the following:

![](images/image_001.webp)

Main heading

Heading

Subtitle

Subheading

Paragraph

Normal

When you apply these formats it looks like this:

# Main heading

## Heading

### Subtitle

#### Subheading

Paragraph

Normal

This in the HTML code that Blogger uses is like this:

<h1 style="text-align: left;">Main heading</h1>

<h2 style="text-align: left;">Heading</h2>

<h3 style="text-align: left;">Subtitle</h3>

<h4 style="text-align: left;">Subheading</h4>

<p style="text-align: left;">Paragraph</p>

<div style="text-align: left;">Normal</div>

In Markdown, the HTML code can be represented as follows:

# Main heading

## Heading 

### Subtitle 

#### Subheading 

Paragraph 

Normal

Where:

  * In Markdown, headings are created using the # symbol. The number of # determines the heading level.
  * Paragraphs in Markdown are created simply by writing text on a new line, with no need for special tags.
  * Markdown has no direct way to specify text alignment such as text-align: left;. By default, text in Markdown is left-aligned, so there is no need to specify it.
  * The <div> tag in HTML has no direct equivalent in Markdown. In this case, since it contains normal text, it simply becomes a line of text.
  * Markdown does not distinguish between <p> and normal text inside a <div>. Both are represented as separate lines of text.

#### REFERENCES

Gruber, J. (2004). Markdown: Syntax. Daring Fireball. <https://daringfireball.net/projects/markdown/syntax>

MacFarlane, J. (2019). CommonMark Spec. CommonMark. <https://spec.commonmark.org/>

Ovadia, S. (2014). Markdown for Librarians and Academics. Behavioral & Social Sciences Librarian, 33(2), 120-124. <https://doi.org/10.1080/01639269.2014.904696>

Xie, Y., Allaire, J. J., & Grolemund, G. (2018). R Markdown: The Definitive Guide. Chapman and Hall/CRC. <https://bookdown.org/yihui/rmarkdown/>

GitHub Docs. (n.d.). Basic writing and formatting syntax. Retrieved August 28, 2024, from <https://docs.github.com/en/github/writing-on-github/basic-writing-and-formatting-syntax>

Cone, M. (2016). Markdown Guide. Leanpub. <https://www.markdownguide.org/>

World Wide Web Consortium (W3C). (2017). HTML 5.2 Recommendation. <https://www.w3.org/TR/html52/>
