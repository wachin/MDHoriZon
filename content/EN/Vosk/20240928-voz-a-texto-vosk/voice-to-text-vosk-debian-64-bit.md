---
description: "Tutorial to convert voice audio to text with VOSK on Debian 11, 12 and 64-bit systems, using pip3, vosk-transcriber and Spanish voice models."
tags:
  - vosk
  - speech to text
  - speech recognition
  - debian
  - python
alternate: ES/Vosk/20240928-voz-a-texto-vosk/debian-64-bits
---
# Voice Audio to Text with VOSK on Debian 11, 12 and 64-bit Derivatives Such as MX Linux, etc.

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/audio-voz-texto-con-vosk-en-mx-linux-de-64-bit-y-basados-en-debian.html

---

VOSK is a speech recognition toolkit:  

![](images/image_001.webp)  

### VOSK

- Supports more than 20 languages and dialects.  
- Works offline, even on lightweight devices such as Raspberry Pi, Android and iOS, in addition to being installable on Linux.  
- Installs with a simple pip3 install vosk.  
- Provides a streaming API for the best user experience.  
- Allows quick vocabulary reconfiguration for the best accuracy.  
- Supports speaker identification in addition to simple speech recognition.  

### Installation on Linux

The following tutorial is made on MX Linux 21 64-bit (VOSK does not work on 32-bit)  

Install the dependency:  

    sudo apt install python3-pip

then:  

    pip3 install vosk

![](images/image_002.webp)

### The audio file

I am going to use a 16000 Hz mono wav file, one I made (you can make it with Audacity):  

test_es.wav

![](images/image_003.webp)

but I have seen that people also use mp3. You can record it with Audacity on your computer with a microphone, or on your cell phone and then transfer it to your computer, as long as it is very clear and well articulated

### Speech-to-text transcription command

With that example, type in a terminal where the file is:

    vosk-transcriber -l es -i test_es.wav -o transcription.txt

![](images/image_004.webp)  

and the transcription turned out well for me:

![](images/image_005.webp)

that is the lyrics of the following worship song:

[Watch the video on YouTube](https://www.youtube.com/watch?v=q9O82hAbWyY)

### Explanation of the command:

The command uses the program **"vosk-transcriber"**, which is part of the Vosk project, an open-source speech recognition engine that allows audio-to-text transcription in several languages.  

Let's break down the command:

**vosk-transcriber -l es -i test_es.wav -o transcription.txt**

**- "vosk-transcriber"**: This is the program that performs the voice-to-text transcription using the Vosk engine.

**- "-l es"**: This is the language selector argument and language code, in this case Spanish. It indicates that the program must use the speech recognition model for the Spanish language:

![](images/image_006.webp)

**- "-i test_es.wav"**: The "-i" option specifies the input file. In this case, "test_es.wav" is the audio file to be transcribed (if you use a name that has spaces you must enclose it in quotes, for example "mi voz.wav" or "mi prueba.mp3").

**- "-o transcription.txt"**: The "-o" option specifies the output file. "transcription.txt" is the file where the text transcription generated from the audio will be saved.

In summary, the command is set up to transcribe the content of the audio file **"test_es.wav"** in Spanish and save the resulting transcription in the file **"transcription.txt"**.

If you need more information about using Vosk or the **"vosk-transcriber"** command, you can consult the official documentation on the Vosk website [[Vosk Speech Recognition Toolkit](https://alphacephei.com/vosk/)].

to see the help, type:

    vosk-transcriber --help

for example the command:

    vosk-transcriber --list-model

shows all available models:  

![](images/image_007.webp)  

The most accurate, largest voice model says there on the page that it is for computers with more than 16 GB of RAM and that they recommend it for server use:

Voice models:  
<https://alphacephei.com/vosk/models>

![](images/image_008.webp)

the translation:

"There are two types of models: large and small; small models are ideal for some limited tasks in mobile applications. They can run on smartphones, Raspberry Pi. They are also recommended for desktop applications. The small model usually has a size of around 50 Mb and requires around 300 Mb of memory at runtime. Large models are for high-accuracy transcription on the server. Large models require up to 16 Gb of memory since they apply advanced AI algorithms. Ideally, they should be run on some high-end servers such as i7 or the latest AMD Ryzen. On AWS you can take a look at the c5a machines and similar machines on other clouds.

Most small models allow dynamic vocabulary reconfiguration. Large models are static and the vocabulary cannot be modified at runtime."

Well, I should mention that I tried it to see what would happen:

    vosk-transcriber -n vosk-model-es-0.42 -i test_es.wav -o transcription.txt

in the following image I show why -n is used:

![](images/image_009.webp)

in the following image you will see the large Spanish model and its size:

Voice models:  
<https://alphacephei.com/vosk/models>

![](images/image_010.webp)

but my poor computer with 4 GB of RAM and 2.2 GHz speed froze.

### How to uninstall

Delete the hidden folders (view them with Ctrl + H):

.local/bin/  
.local/lib/

![](images/image_011.webp)

but if you have any other python application it will also be deleted. This was useful to me because when I used the huge voice and my computer froze, afterwards VOSK no longer worked with the small voice, but after deleting the VOSK files I installed it again and it worked well again.

God bless you   

**REFERENCES:**  

Vosk speech recognition tool  
<https://alphacephei.com/vosk/>  

Pip install not working #66  
<https://github.com/alphacep/vosk-api/issues/66>  
<https://github.com/alphacep/vosk-api/issues/66#issuecomment-1294580890>  
vosk-transcriber -l cn -i sample.ogg  

Automatic Speech Recognition with Vosk  
<https://medium.com/@johnidouglasmarangon/automatic-speech-recognition-with-vosk-828569219f2b>  
vosk-transcriber --list-model  
vosk-transcriber -n vosk-model-small-pt-0.3 -i audio_pt_br.mp3 -o transcription.txt 
