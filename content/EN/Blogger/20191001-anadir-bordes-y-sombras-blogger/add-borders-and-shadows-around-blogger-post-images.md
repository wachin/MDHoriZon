---
description: "How to add a border and a shadow with CSS to the images Blogger inserts in posts by editing the theme's HTML template."
tags:
  - blogger
  - css
  - borders and shadows
  - html template
  - images
alternate: ES/Blogger/20191001-anadir-bordes-y-sombras-blogger/imagenes-de-entrada
---
# Add borders and shadows around images inserted in a Blogger post

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/anadir-bordes-y-sombras-alrededor-de.html

---

When I used to write a post on this Blog, before I almost always added a shadow when I inserted an image, but now since Shutter is no longer available to install on the new versions of Linux I no longer have a way to do it, but it occurred to me that perhaps there would be a way for Blogger to automatically add a shadow when inserting an image, and well this is my research, based on:  

Add Border and Shadow Around Blogger Post Image  
<https://www.bloggerspice.com/2014/12/how-to-add-border-and-shadow-on-blogger-images.html>  

**INSTRUCTIONS:**  
**(Make a backup of your template before modifying it)**  

**In editing the Blogger theme

![](images/image_001.webp)  

there I searched with "Ctrl + F":  

.post img  

Note: The author of this solution (the link is above) says that we may find that text in one of the following forms:  

> .post img{  
> ..................................................  
> ..................................................  
> }

or  

> .post img  
> {  
> ..................................................  
> ..................................................  
> }

or  

> .post-body img, .post-body .tr-caption-container, .Profile img, .Image img,  
> .BlogList .item-thumbnail img {  
> ..................................................  
> .................................................  
> }

where those dots ....... mean any text that might be written. In my case all the text that is in my blog is this:  

![](images/image_002.webp)  

or what is the same:  

> .post img {  
>  max-width: 100%;  
> }

And I must delete this one and put instead of that code any of the following, which it is better that you see in the original post and copy them from there:  

<https://www.bloggerspice.com/2014/12/how-to-add-border-and-shadow-on-blogger-images.html>  

Note: In case that post is ever deleted, here I have a backup:  

**Change made by me in my HTML template**  
The code I have made for my template based on what I learned is the following:  

> .post img {  
>  max-width: 100%;  
>  box-shadow: 0 0 20px rgba(0, 0, 0, .9);  
> }

**Note:** I have to add the code: "max-width: 100%;" because that is how it was in the custom template I am using from:  

<https://btemplates.com/blog/maya-template/>  

If I do not put that code the entire main template of my Blog on Blogger gets damaged.  

here I put an image of my replacement, and I save the theme there in the button:  

![](images/image_003.webp)  

By the way, to calculate the shadow color in rgba I used the following service, use it (there I explain it):  

<https://www.w3schools.com/code/tryit.asp?filename=G9E8XOY0YJMR>  

and now yes, in all the posts of my blog a dark border has been added to every image, for example:  

![](images/image_004.webp)  

I say goodbye, if you have any question let me know, God bless you  
