---
description: "If you have used GitHub for a while, you have probably already gotten used to seeing repositories that look like this:"
tags:
  - github
alternate: ES/git/20260917.1-organizaciones-VS-cuentas-personales-en-github/Organización-vs-github
---
# Why do some repositories on GitHub not carry the creator's username?

![](images/Portada.webp)

If you have used GitHub for a while, you have probably already gotten used to seeing repositories that look like this:

```
https://github.com/tu-usuario/nombre-del-programa
```

That is, first your username, and then the repository name. This is how you normally create your repos: you have a personal account, and all your projects go there, whether one or a hundred.

But surely at some point it has happened to you —it happened to me— that you come across famous projects whose URL looks strange, as if the username and the repository name were the same. For example:

- https://github.com/marktext/marktext
- https://github.com/vnotex/vnote
- https://github.com/chardet/chardet

At first this can be quite confusing. One thinks: "could it be that this GitHub account is only good for that one program?" And in a sense, yes, but it is not a personal user account like yours or mine!

## The key: it is not a user, it is an organization

On GitHub there are two types of accounts that can "own" repositories:

### 1. Personal user account

It is the account you normally register with. Your personal repositories go there, and you can have as many as you want: ten, a hundred, a thousand. They all share your same username at the start of the URL.

### 2. Organization

An organization is a special GitHub account that does not represent a single person, but a project, a company, a community, or a team. It has its own name (its own "namespace", as it is technically called), separate from the personal account of whoever created it. Inside an organization you can create one or more repositories.

When someone creates an organization with the same name as their project —for example, an organization called `chardet`— and inside it creates a repository also called `chardet`, the result is that URL that looks "duplicated": `chardet/chardet`. But in reality they are two different things: the organization (the "user" that appears first) and the repository (what appears after).

## Why would someone do this?

Creating an organization for a project, instead of leaving it hanging from a single person's personal account, has several advantages:

- **Its own identity**: the project is separated from the original creator. If at some point that person steps away from the project, the project continues to exist under its own name, not under a particular person's name.
- **Collaborators with more administrative power**: in an organization you can add several people as administrators of the whole project (not just as collaborators of a single repository), with permissions organized by teams.
- **It looks more "serious" or independent**: it gives the impression that the project has its own entity, rather than being "so-and-so's repo".
- **Room to grow**: if the project needs more than one repository (for example, one for the code, another for the documentation, another for a website), they can all live under the same organization namespace, instead of piling up in the personal account.

## An example to understand it better

Let's imagine a user named Miky, whose personal GitHub account is:

```
https://github.com/miky
```

Miky has all his personal repositories there, with URLs like `github.com/miky/proyecto1`, `github.com/miky/proyecto2`, etc.

One day, Miky decides to create a new program called "jamin". If he creates it the normal way, in his personal account, the URL comes out like this:

```
https://github.com/miky/jamin
```

That is expected and nothing strange: it is his account, with his username, and inside it the repository "jamin".

But if Miky wanted "jamin" to have its own identity —separate from his personal account, as happens with `chardet` or `marktext`— what he would have to do is create an **organization** called `jamin` (if the name is available), and inside that organization create the repository, also called `jamin`. There, yes, the URL would come out as:

```
https://github.com/jamin/jamin
```

And there is the difference: in the first case, "jamin" lives inside Miky's personal account. In the second case, "jamin" has its own account (an organization), independent of Miky, even though he is still the one who administers it.

## How is an organization created on GitHub?

It is free and simple:

1. Go to https://github.com/organizations/new
2. Choose a name for the organization (if the one you want is available)
3. Follow the steps to configure it
4. You can now create repositories inside that organization, and you will still be its administrator

Important: this **is not** the same as creating a second personal user account. Having several personal accounts to evade GitHub limits goes against its terms of service, but creating an organization to give a project its own identity is totally normal and that is precisely what that feature exists for.

## In summary

If you ever see a GitHub URL where the username and the repository name are the same (like `chardet/chardet`, `marktext/marktext`, or `vnotex/vnote`), you now know that it is not a personal account dedicated to a single program, but an **organization** created specifically to give that project a home of its own. It is a useful tool when a program grows enough to deserve its own identity, separate from the personal account of whoever started it.
