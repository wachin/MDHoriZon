---
description: "Today we will see how to use Timidity in server mode; in this mode we will not be able to use the simple way to open a midi, for example"
tags:
  - linux
  - kernel
  - apt
  - github
alternate: ES/Timidity/20260427.1-Cómo-abrir-un-MIDI-usando-Timidity-en-modo-servidor/Timidity-server-mode-open-MIDI
---
# Using Timidity in server mode to open and listen to a MIDI

![](images/Portada.webp)

Today we will see how to use Timidity in server mode; in this mode we will not be able to use the simple way to open a midi, for example `timidity tu_archivo.mid`

## Install Timidity and dependencies

Install Timidity and dependencies:

```bash
sudo apt-get install timidity fluid-soundfont-gm alsa-utils
```

The package “fluid-soundfont-gm” is necessary for timidity so that the virtual instruments sound, because if it is not installed this error appears when reading the configuration file timidity.cfg:

```bash
/etc/timidity/fluidr3_gm.cfg: No such file or directory
timidity: Error reading configuration file.
Please check /etc/timidity/timidity.cfg
```

which inside itself has the file:

/etc/timidity/fluidr3_gm.cfg

it can be seen in Synaptic

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiFHg0e3fLAPhclJCsgu8Ih3lHYE6yky7tnbV_Ja-NMPgGmQt9TIgBhyphenhyphend6P_FyiPWQ9MT8sH1Q3UhzhiXOVTHmfT8aNLqmigcKWRactmxZ7w2DDiKZETt8R8N_hkLrexfdn_hkVBGZSBY8/s16000/ksnip_20210724-220225.png)


### Load (enable) "sequencer" support

Put in the terminal:

```bash
modprobe snd_seq
```

The command `modprobe snd_seq` is used to **load (enable) "sequencer" support** in the Linux kernel.

#### The difference between Audio and MIDI

*   **Normal audio (PCM):** When you listen to an MP3 or a video, Linux needs a driver to send sound to the speakers.
*   **MIDI (Sequencer):** MIDI is not audio, it is "instructions" (like digital sheet music: "play this note", "raise the volume"). For Linux to understand these instructions and be able to route them from one program to another (from `aplaymidi` to `Timidity`), it needs a specific management system.
*   **`modprobe`**: It is the Linux tool to add functionality to the kernel in real time without rebooting.
*   **`snd_seq`**: It is the name of the driver (**S**ou**nd** **Seq**uencer). It creates an internal network inside your computer where programs can connect to each other to send musical notes. **Without this command:** The system knows how to play sound, but it does not have internal "cables" to connect the player's output with the synthesizer's input. **With this command:** The "virtual ports" are activated. That is why when you run `aconnect -l` you see the list of clients (TiMidity, System, etc.).

### Start Timidity in server mode and in the background

We must start Timidity in server mode and in the background by enabling the MIDI ports to receive notes from other programs, optimizing performance and adjusting audio stability

Put this command:

```bash
timidity -iA -Os -B2,8 &
```

The command does the following: *"Run **Timidity**, enable the ALSA **MIDI ports** (`-iA`), use the **fast mode** so as not to overload the processor (`-Os`), set a **medium-sized buffer** to avoid cuts (`-B2,8`) and do all this **in the background** so that I can keep using the terminal (`&`)."*

This command is the "master key" that configures your virtual synthesizer. Each letter and number has a specific function to tell the computer **how** the sound should behave.

In my case on my computer it returns:

```
wachin@mx23:~
$ Requested buffer size 2048, fragment size 1024
ALSA pcm 'default' set buffer size 2048, period size 1024 bytes
TiMidity starting in ALSA server mode
Opening sequencer port: 128:0 128:1 128:2 128:3
```

The translation of the third line is **"TiMidity starts in ALSA server mode"**, that is, it is running in the background (running as a "virtual synthesizer" in the background)

## Testing that it works

To test with a MIDI file to see if we hear the instruments, being like this you cannot run `timidity archivo.mid` to listen to the file; instead, we must send it the file using the port that was opened (the **128:0**) and for that we need to use a MIDI player for ALSA called `aplaymidi` because TiMidity is waiting to receive musical notes. 

**Note:** Any program on Linux that works as a MIDI sequencer or MIDI player and is compatible with ALSA can connect to that port to send it notes so that TiMidity plays them

### **Identify the port:** 

Normally, when you start TiMidity like this, it uses port **128:0**. You can verify it by typing:

```bash
aconnect -l
```

You should see a line that says `client 128: 'TiMidity'...`, in my case it shows:

```
wachin@mx23:~
$ aconnect -l
client 0: 'System' [type=kernel]
    0 'Timer           '
	Connecting To: 144:0
    1 'Announce        '
	Connecting To: 144:0
client 14: 'Midi Through' [type=kernel]
    0 'Midi Through Port-0'
client 128: 'TiMidity' [type=user,pid=8691]
    0 'TiMidity port 0 '
    1 'TiMidity port 1 '
    2 'TiMidity port 2 '
    3 'TiMidity port 3 '
client 144: 'PipeWire-System' [type=user,pid=1481]
    0 'input           '
	Connected From: 0:1, 0:0
client 145: 'PipeWire-RT-Event' [type=user,pid=1481]
    0 'input           '
```

### Play the file by sending it to that port:

Open a terminal where the MIDI file is, example:

```bash
aplaymidi -p 128:0 "nombre archivo.mid"
```

**Command explanation:**

*   `aplaymidi`: It is the command to play MIDI.
*   `-p 128:0`: It tells it "send the music to port 128", which is where your TiMidity is listening.
*   `tu_archivo.mid`: It is the file you want to listen to.

---

### If you want to stop the server (Return to normal mode)

We can stop it by putting in a terminal:

```bash
killall timidity
```

or look for it from the Operating System's task manager (there should always be one installed), search for the word timidity, right-click and close or kill the process.

### Why this tutorial

I made it because I want to get the program DrumBurp working again, of which I have made a Fork at:

[https://github.com/wachin/DrumBurp](https://github.com/wachin/DrumBurp)

Because Linux does not load this driver by default. This way I make sure the "MIDI infrastructure" is ready and working, so that Drumburp can play sound

---

God bless you

---
