---
description: "Explanation of LibreOffice's .fodt (Flat Open Document Text) format: what it is, its advantages with version control and how to generate these files."
tags:
  - libreoffice
  - fodt
  - opendocument
  - version control
  - xml
alternate: ES/LibreOffice/20201128-que-es-un-archivo-fodt/formato-flat-open-document
---
# What is a .fodt file (FODT Flat Open Document Text)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/06/que-es-un-archivo-fodt-fodt-flat-open.html

---

I noticed LibreOffice has a text file in which you can save, it is called .fodt (FODT Flat Open Document Text), and I started to find out what it is:  

**File / Save As**  

![](images/image_001.webp)  

and I found information in English and I will put it here translated from the following page:  

**Advantages of FODT format in LibreOffice | box.matto.nl**  
<https://box.matto.nl/fodtformat.html>  

**TRANSLATION:**  

# Advantages of the FODT format in LibreOffice 

Last edited Sun 26 Feb 18:31:17 2017

[LibreOffice](https://www.libreoffice.org/) , the free office suite, has several components. [Writer](https://www.libreoffice.org/discover/writer/) is the component used for text documents, just like Microsoft Word. Writer can handle many formats. The text format [OpenDocument](https://en.wikipedia.org/wiki/OpenDocument) (abbreviated odt) is the native format of LibreOffice.

## Open Document Format

It is very important to use open formats for files and documents. Closed-source vendors, such as Microsoft, use their file formats as a weapon to force users to buy new versions. LibreOffice, like most open source applications, uses open formats to encourage collaboration with other applications. Because of its open format and the lack of a commercial need to force users to use new versions, the open format can be used for many years and will remain readable for decades to come.

## FODT format

A special variant of the odt format is the fodt format.  

The fodt format is a single XML document, also known as Flat XML or uncompressed XML files. The odt file normally used is a collection of several subdocuments that are compressed together. The resulting file, the odt, of a LibreOffice text document will be smaller than the fodt version of the same document. However, fodt has some advantages.  

## First advantage: use of a version control system (VCS).

The fodt is a flat-file XML document, so the content of this file is only plain text. This makes it ideal for use with a [version control system](https://en.wikipedia.org/wiki/Version_control). With the help of a version control system it is possible to track every change in the document between commits in the version control system. A history of the document is thus built. In addition, this makes it possible to return to a previous version.  

> Version control, not only for developers

Version control systems are developed to allow a team to work on the same set of documents. However, it is also very useful to have a personal version control system.  
Version control systems were originally created for the collaborative development of computer applications. Developers were writing source code and the version control system made it possible for more than one developer to be working on the same source code files. Changes from several different developers can be combined into a new version. There is a complete history of the development of the source code. Version control makes it possible to trace each change to the person who committed the change. What works for source code also works for other text files. Version control systems are very useful, and not only for developers.

## Private or personal version control system.

Even when you are not working with several people on the same file, a version control system has its value. This is the area where a personal version control system is used. The important features of a private or personal version control system are the possibility of returning to previous versions and having a central document management system.  
To bring fodt files into a personal version control system, several options can be used, such as the following.  

  * RCS
  * CVS
  * Git  

### RCS

[Revision_Control_System](https://en.wikipedia.org/wiki/Revision_Control_System) or RCS is a fairly old version control system. However, it is still in use; for example, [Emacs offers default support for RCS](https://www.emacswiki.org/emacs/RevisionControlSystem) as a version control system. Of course, one can use any other VCS with Emacs,  

It is easy to [adopt Vim to automatically save backup versions in RCS](https://box.matto.nl/autovimrcs.html) .  

RCS uses the same storage as the files it has under version control. Normally, in the directory with the documents that are under revision control, there will be an RCS subdirectory. This makes it easier for applications like Emacs and Vim to send it changes. The disadvantage is that RCS will not help you with a backup strategy.

### CVS

[The Concurrent Versions System](https://en.wikipedia.org/wiki/Concurrent_Versions_System) or CVS follows the client-server model. The server provides a central repository and the clients commit their changes to this repository.  
CVS is used heavily in open source systems such as FreeBSD and OpenBSD, so it is very stable and robust.  
When you use CVS on your home network, you will have to set up a CVS server. If you are already running a FreeBSD, OpenBSD or Linux server on your network, this will not be much work and will not be very complicated either.  
The storage of the central repository is separated from the user's work area. When CVS is used on the local workstation, the user must check changes in and out of the documents from the central repository. Therefore, using a personal CVS immediately helps protect the document from storage locks on your local workstation.  
By putting all important files under the control of the central repository, taking care of only the backup of this repository is an excellent policy to protect your work.

### Git

[Git](https://en.wikipedia.org/wiki/Git) is a version control system much newer than RCS and CVS. Git is a [distributed version control system](https://en.wikipedia.org/wiki/Distributed_version_control) . This means that several instances of a repository can live in many places.  
Working with Git as a personal version control system on your home network is very easy if there is already a FreeBSD, OpenBSD or Linux server running on your network. You just have to install Git on the server and on your workstation. Add a user (often: "git") on your server. For each project, let this user create a separate git repository in their home directory. Now on your workstation you can clone this repository (this is what Git calls a checkout) and, at regular intervals, commit your changes to this repository. Git uses ssh to collect the files, so it uses  

    git clone <user>@yourserver:repository.git

to clone a repository from the server to your local workstation.  
This way, you have a central repository with all your important files, which can be the basis of a backup policy (see above in CVS).

## Second advantage: generating fodt files

Because the files are only plain text files. This makes it possible to use fairly simple but no less powerful tools such as awk to generate fodt files from other plain text files.  
Also, scripts such as shell scripts or Perl scripts or Python can generate fodt files.  
When generating fodt files, special care must be taken to convert some special characters into their html entities, such as the < and > characters.  
