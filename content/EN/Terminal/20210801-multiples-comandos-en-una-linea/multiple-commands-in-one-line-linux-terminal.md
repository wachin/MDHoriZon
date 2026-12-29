---
description: "How to run several video conversion commands in sequence on a single Linux terminal line using && and the backslash."
tags:
  - terminal
  - bash
  - mencoder
  - chained commands
alternate: ES/Terminal/20210801-multiples-comandos-en-una-linea/terminal-de-linux
---
# Running multiple sequential commands on one line in the Linux terminal

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/08/ejecucion-de-multiples-comandos-en-una-terminal-de-linux.html

---

I need to run several lines of a command to convert videos (in this case with mencoder) and I don't want to do it one by one, which would be like this:  

    mencoder "Película A (a convertir).mp4" -o "Película A (convertida).mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255

and after that movie has finished converting (I have to be there present) I must put in the terminal:  

    mencoder "Película B (a convertir).mp4" -o "Película B (convertida).mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255

and then after that movie has finished converting I must put in the terminal:  

    mencoder "Película C (a convertir).mp4" -o "Película C (convertida).mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255

## SOLUTION:

The Solution is to use double && and I must not be present, but when the first movie finishes processing the next one will follow automatically:  

    mencoder "Película A (a convertir).mp4" -o "Película A (convertida).mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255 && \  
    mencoder "Película B (a convertir).mp4" -o "Película B (convertida).mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255 && \  
    mencoder "Película C (a convertir).mp4" -o "Película C (convertida).mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255 && \

## Example:

    mencoder "La Mujer del Predicador.mp4" -o "./Mencoder/La Mujer del Predicador.mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255 && \  
    mencoder "Triunfo En La Adversidad.mp4" -o "./Mencoder/Triunfo En La Adversidad.mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=2491:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=192 && \  
    mencoder "El campamento de mi vida castellano.mp4" -o "./Mencoder/El campamento de mi vida castellano.mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=2399:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=320 && \  
    mencoder "La decisión de Alison.mp4" -o "./Mencoder/La decisión de Alison.mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=2836:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=192 && \  
    mencoder "Policarpo.mp4" -o "./Mencoder/Policarpo.mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=2802:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=192 && \  
    mencoder "Por la Gloria.mp4" -o "./Mencoder/Por la Gloria.mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=2441:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=192

Seen in the Geany text editor:  

![](images/image_001.webp)

![](images/image_002.webp)

**Note:** I have that file configured like this:  

![](images/image_003.webp)

#### This is because it means:  

> A && B && C # Run B if and only if A finished successfully and then run C if and only if B ran successfully, etc

and the backslash \ causes the next line below (line break) to be executed  

**Note:** I know it could be done like this:  

    mencoder "Película A (a convertir).mp4" -o "Película A (convertida).mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255 && mencoder "Película B (a convertir).mp4" -o "Película B (convertida).mp4" -ovc lavc -lavcopts vcodec=mpeg4:vbitrate=1362:vpass=1 -ffourcc DX50 -oac mp3lame -lameopts br=255

But the problem with doing it that way is that it is not very easy to understand, you cannot read what is there very well, and it is difficult to edit the commands because it would be difficult to find things in that maze, since the movie names are not short  

#### REFERENCES:  

Backslash - Wikipedia, the free encyclopedia  
<https://es.wikipedia.org/wiki/Barra_inversa>  

Backslash - Wikipedia  
<https://en.wikipedia.org/wiki/Backslash>  

& - Wikipedia, the free encyclopedia  
<https://es.wikipedia.org/wiki/%26#Usos_en_inform%C3%A1tica>  

Ampersand - Wikipedia  
<https://en.wikipedia.org/wiki/Ampersand#Computing>  

bash - Which one is better: using ; or && to execute multiple commands in one line? - Ask Ubuntu  
<https://askubuntu.com/questions/334994/which-one-is-better-using-or-to-execute-multiple-commands-in-one-line>  
<https://askubuntu.com/a/539293/145772>  

Linux Bash Syntax: Meaning of &&, \, and - - Server Fault  
<https://serverfault.com/questions/53577/linux-bash-syntax-meaning-of-and>  
<https://serverfault.com/q/53577/800907>  
