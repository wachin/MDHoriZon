---
description: "If you have ever seen GitHub profiles with those colorful \"little stamps\" that show the languages, technologies, and social networks a person uses…"
tags:
  - debian
  - linux
  - pyqt
  - python
alternate: ES/git/20260917.2-Como-agregar-badges-a-tu-perfild-de-github/badges-en-github
---
# How to add badges to your GitHub profile

![](images/Portada.webp)

If you have ever seen GitHub profiles with those colorful "little stamps" that show the languages, technologies, and social networks a person uses, you have probably wondered how they are made. In this tutorial I show you exactly how I added them to my own profile ([github.com/wachin](https://github.com/wachin)), using a free tool that does not require any programming.

## What are GitHub badges?

Badges are those small rectangular images that look like this:

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)

They show at a glance which technologies you master, which social networks you are on, or how people can support your work (donations, sponsorships, etc.). They look very professional and give personality to your profile README.

## The site I used: markdown-badges

The tool I used is called **markdown-badges**, and you can find it at:

👉 [ileriayo.github.io/markdown-badges](https://ileriayo.github.io/markdown-badges/)

It is the largest and most curated collection of badges in Markdown format, organized by categories: programming languages, frameworks, databases, operating systems, social networks, blog platforms, donation services, and many more.

## Step by step to add your badges

### 1. Create (or edit) your profile README

If you do not have it yet, on GitHub you must create a repository with the same name as your username (for example, if your username is `wachin`, the repository is called `wachin`). Inside that repository, the `README.md` file is the one shown on your profile page.

### 2. Find the badge you need

Go to [ileriayo.github.io/markdown-badges](https://ileriayo.github.io/markdown-badges/) and use `Ctrl + F` (or `Cmd + F` on Mac) to search for the name of the technology, social network, or platform you want to show. The site is organized into categories such as:

- Programming languages
- Frameworks and libraries
- Databases
- Operating systems
- Social networks
- Blog platforms
- Donation/funding services
- Design tools
- And many more

### 3. Copy the Markdown code

Each badge has three columns: the name, a preview of how it looks, and the Markdown code ready to copy. You only have to copy that code and paste it into your `README.md`.

For example, to show that you use Python, the code would be something like:

```markdown
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
```

### 4. Turn your badges into links (optional but recommended)

A trick I use on my own profile is to wrap the badge inside a link, so that clicking it takes you directly to my profile on that social network. The syntax is:

```markdown
[![Alt text](BADGE_URL)](URL_YOU_WANT_TO_LINK_TO)
```

For example, this is how I use the Telegram badge in my own README:

```markdown
[![Telegram](https://img.shields.io/badge/Telegram-2CA5E0?logo=telegram&logoColor=white)](https://t.me/pfslee)
```

This makes the badge clickable and takes you directly to my Telegram chat.

### 5. Change the style if you want

The site uses the `for-the-badge` style by default (the large rectangular badges), but shields.io —the service that generates the images behind these badges— offers 5 different styles: `plastic`, `flat-square`, `flat`, `social`, and `for-the-badge`. If you prefer a more discreet style, just replace the word `for-the-badge` in the badge link with the style you prefer.

## A real example: how I organized my own profile

In my README I use badges in two different ways:

**1. As a row of social networks at the top**, each linking to my corresponding profile (Twitter, Telegram, Facebook, Instagram, LinkedIn, YouTube).

**2. As a row of technologies**, to show at a glance what I work with: Python, PyQt6, Git, Linux, Debian, Kotlin, Android, among others.

Both groups use the same badge format; the only difference is whether they are wrapped in a link or not.

## Final tip

You do not need to add every badge you find: choose only those that really represent your work or your active social networks. A profile with 5 or 6 well-chosen badges looks cleaner and more professional than one saturated with insignia that add no real information about you.

If you have doubts about how to put together your own profile README, leave them in the comments and I will gladly help you.
