---
description: "If you come from Windows, you are used to programs like Notepad or Word where everything is done with the mouse."
tags:
  - linux
  - macos
alternate: ES/nano/20250807-Cómo-usar-nano-en-Linux/Cómo-usar-nano-en-Linux,-mejorado
---
# How to use Nano on Linux (Designed for Windows users)

If you come from Windows, you are used to programs like **Notepad** or **Word** where everything is done with the mouse. In Linux there are also graphical programs, but many times you will need to edit files **from the terminal (black screen)**.

That is where **Nano** comes in.

👉 **Nano is like "Notepad" but inside the terminal.**

It is easy to use and perfect to get started.

---

# What is Nano for?

Nano is ideal for:

* Editing important system files
* Creating text files quickly
* Working on servers (without a graphical interface)

---

# KEY concept (very important)

⚠️ In Nano **you do not use the mouse like in Windows** (although sometimes it works). Everything is done with the keyboard.

---

# Open or create a file

Open the terminal and type:

```bash
nano miarchivo.txt
```

👉 If the file exists → it opens it  
👉 If it does not exist → it creates it automatically in your HOME

💡 This is normal in Linux (unlike Windows)  

---

# What will you see on the nano screen?

* A large area to write (like Notepad)
* At the bottom commands appear such as:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhFw4iTcr9nAnUhtBUJD2Q5wl-QFyEagF0v6JlqncJH0lnYaoJRqx_vVEfnCbuWpjpxQTX7FKMXotYDWeXQRKiQYODqX2o7twrQSxOh71fBa0yZAD9OCsWRH33YlaKgWiB4RK0vT8WiLQwQY_cO5e9fYPbySgftsX6pclogY5tEkkPq7ngOUvG0hfJ0o4k/s915/Las%20opciones%20de%20nano.png)

## **Keyboard shortcuts in Nano, which appear at the bottom (explained)**

this is what each one means:

* Ctrl + G (`^G`) → **(Help)** Opens Nano's help
* Ctrl + O (`^O`) → **(Save)** Saves the file (like Ctrl + S in Windows)
* Ctrl + W (`^W`) → **(Search)** Searches for text inside the file
* Ctrl + K (`^K`) → **(Cut)** Cuts the current line or selected text (it is a kind of "internal clipboard" called the **cut buffer** and leaves it there until you use it)
* Ctrl + T (`^T`) → **(Execute)** Runs external commands or tools
* Ctrl + C (`^C`) → **(Location)** Shows the line and column where you are
* **Esc** + U (`M-U`) → **(Undo)** Undoes the last action (like Ctrl + Z)
* Ctrl + X (`^X`) → **(Exit)** Closes Nano
* Ctrl + R (`^R`) → **(Read file)** Inserts the content of another file
* Ctrl + \ (`^\`) → **(Replace)** Searches and replaces text
* Ctrl + U (`^U`) → **(Paste)** Pastes what you cut
* Ctrl + J (`^J`) → **(Justify)** Arranges the text into paragraphs
* Ctrl + / (`^/`) → **(Go to line)** Lets you go to a specific line
* **Esc**+ E (`M-E`) → **(Redo)** Redoes an undone action

## Explanation

👉 In Nano, you will see that many commands start with:

* `^` → means **Ctrl**
* `M-` = Meta → means **Alt**, but in many terminals **Alt** does not work for this; instead a menu appears at the top (File, Edit, etc.), and specifically if you hold it down for two seconds you will see all the letter combinations it works with. In this tutorial `M` will mean `Esc`, not `Alt`

Example:

* `^O` = **Ctrl + O** = Save
* `M-U` = **Esc + U** = Undo


---

# How to avoid very common problems when using nano and pressing several keys

When you use nano, do not use key combinations that you do not know what they do, for example "Esc + i", because in other combinations it is possible that nano stops working waiting for you to enter something, but you will not know what to do. So for that reason in nano only use modifier key combinations if you know what you are doing, to avoid wasting time and unnecessary headaches. And although in this tutorial I hope to explain as best as possible how to use nano, if you want to try some key combination that you imagine in your mind, ask an AI first before doing it.

## Modifier Keys (the ones combined with others)

|    Key    |    Full name    |     Spanish name      |                                        Main function                                        |
| --------- | --------------- | --------------------- | ------------------------------------------------------------------------------------------- |
| **Ctrl**  | **Control**     | Tecla Control         | Modifies the behavior of other keys to run commands (e.g.: `Ctrl+K` in nano).               |
| **Alt**   | **Alternate**   | Tecla Alternar        | Accesses secondary functions or menus (it should be `Alt` for nano, but `Esc` works).       |
| **Shift** | **Shift**       | Mayús / Tecla de cambio | Types uppercase letters or the upper symbol of a key. It also extends selections.         |
| **AltGr** | **Alternate Graphic** | Alt Gráfico     | Accesses third symbols on keys (e.g.: `@`, `#`, `€` on Latin keyboards).                    |

## Other related special keys

|             Key               |                     Name                      |                             Function in shortcuts                              |
| ----------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------- |
| **Esc**                       | Escape                                        | In nano it works as Alt → `M`                                                 |
| **Super** / **Win** / **Cmd** | Windows key (Linux/Windows) or Command (macOS) | It may not work on some Linux distributions; it would have to be configured to use it |
| **Fn**                        | Function                                      | On laptops, combines with F1-F12 to control brightness, volume, etc.          |

---

### Practical tip for beginners

1. **First press and hold** the modifier key (`Ctrl`, `Esc`, etc.).
2. **Without releasing it**, press the second key (letter, number or symbol).
3. **Release both** when finished.

> Example: For `Ctrl + K` in nano → hold `Ctrl` down → press `K` → release both.

---

### And on my physical keyboard?

- **Ctrl**: It is usually in the lower corners, sometimes abbreviated as `Ctrl`.
- **Alt**: On both sides of the spacebar (in this tutorial it is not useful for nano, but it is if it is a shortcut in the terminal menu)
- **AltGr**: To the right of the spacebar (on international keyboards).
- **Shift**: Up arrow ⇧, on both sides of the keyboard.
- **Esc**: Upper left corner → `M`

Are you using a Spanish keyboard (Latin America or Spain)? Give those details of your layout to an AI so it can tell you where to find specific symbols or how to configure custom shortcuts. By the way, I live in Ecuador and I have never seen a "Latin American" keyboard in any store; all the keyboards they sell are Spanish Spain, I advise you to use that one in your Linux configuration so that, for example, the accents match the keyboard.

---

# How to avoid common problems when using Nano

When you use Nano, it is important to understand that many key combinations activate special functions.

👉 If you press combinations without knowing what they do (for example: `Esc + I` or others), it may seem that Nano "stays waiting for something" or stops responding as you expected.

But do not worry, Nano **has not frozen**; what happens is that you activated some function or command and Nano is waiting for you to complete an action. For example:

* Search for text
* Go to a line
* Enable/disable an option

How to fix it? Very easy. Press:

* `Esc`
* or `Enter`
* or `Ctrl + C`

✔ This cancels the current action (or should do so)
✔ Nano returns to normal (or should return)

When you start using Nano:

👉 Use only these basic commands:

* `Ctrl + O` → Save
* `Ctrl + X` → Exit (if you press shortcuts to experiment and do not know what you are doing, there will be no choice but to exit and then enter again)
* `Ctrl + W` → Search

👉 And little by little you can learn the others.

---

# Problem: The cut buffer is empty

Sometimes, when using Nano, this message may appear:

```plaintext
[ El búfer de cortado está vacío ]
```

👉 Nano has a kind of "internal clipboard" called the **cut buffer**. That buffer is filled when you use:

* **Ctrl + K** → cut text

And it is used when you do:

* **Ctrl + U** → paste text

This message appears when you try to **paste (Ctrl + U)** without having cut anything before.

👉 It is like pressing "paste" in Windows without having copied anything, except that in Linux it shows you that message.

When this message appears:

👉 Nano **stays waiting for a valid action**  
👉 And some shortcuts may seem to "not work"  

 How to fix it? (the safest way)

Press:

```
Esc  y luego U
```

---

# Typing and moving around

Inside Nano you can:

* Type normally
* Use the keyboard arrows to move
* Delete with:

  * Backspace (←)
  * Delete (Del)

---

# Save file

👉 Press:

```
CTRL + O
```

Then:

```
Enter
```

To write to the file

---

# Exit Nano

👉 Press:

```
CTRL + X
```

---

# How to copy text and paste it elsewhere

For two solutions **inside `nano`** or **between `nano` and other applications**

## Copy inside `nano` (editor's internal clipboard)

`nano` does not use `Ctrl+C` / `Ctrl+V` to copy and paste. Nor is Shift used in nano to hold it down and select text; instead it has its own system:

### **Copy a whole line:** 

1. While positioned anywhere on a line press `Esc` + `6`; It seems nothing has happened, but the whole line has already been **copied**
2. **Paste:** `Ctrl + U` (anywhere in the open file)
 

### **Copy a block of text:**

1. Place yourself at the beginning or end of a text you want to copy and press `Ctrl + 6` → enables selection mode.
2. Move the cursor with the **arrows** to highlight the text; depending on where you placed yourself it will be to the left or right.
3. `Esc` + `6` → **copies** the selection.
4. **Paste:** `Ctrl + U` (anywhere in the open file)

---

## Copy between `nano` and other applications (terminal/system)

To move text from `nano` to another window (or vice versa), use your **terminal** shortcuts:

- **Linux / macOS:** `Ctrl + Shift + C` (copy) / `Ctrl + Shift + V` (paste)
- **Windows (Terminal / PowerShell):** `Ctrl + C` / `Ctrl + V`
- **With the mouse (Linux/X11/Wayland):** Select with left click → it copies automatically. Paste with middle click or `Shift + Insert`.

or also, in the terminal, select the text and right-click and copy, and go to your other program and paste it with right-click paste.

`nano` keeps its clipboard isolated from the system. If you need to exchange text frequently, the fastest way is to use the terminal shortcuts or mouse selection.

---

# Text search

To search for text inside a file:

1.  Press `Ctrl + W` (abbreviated as `^W` in Nano).
2.  Type the text you want to search for and press **Enter**.
3.  Nano will take you to the first match. To search for the next match, press `Ctrl + W` again and then **Enter**.

**Tip**: If you want the search to be case-insensitive, press `Alt + C` before starting the search.

**Practical example**: If you search for the word "configuración":

1.  Press `Ctrl + W`.
2.  Type "configuración" and press **Enter**.
3.  Nano will highlight the first match. Use `Ctrl + W` to search for the next one.

---

# Go to a specific line

👉 Very useful when there are errors

Press:

```
Ctrl + _
```

Then type the line number:

```
42
```

Enter

---

# How to select a lot of text and delete it in Nano?

Nano **does not have mouse selection** to cut text in pure console mode (it only works in graphical terminals with mouse support), but you can **use keyboard shortcuts to mark blocks of text and delete them**:

**Steps**:

1.  **Place the cursor at the start of the text** you want to delete.

2.  **Press `Esc + A`** This enables **selection mode** (mark set) and if you press it again you disable it (mark cleared)

3.  **Move the cursor** with the arrow keys to select the desired block (you will see the cursor start highlighting text as you move).

4.  **Press `Ctrl + K`** to **cut** the selected text (removes that text from there and moves it
5.  to Nano's internal clipboard).

5.  You can then paste it elsewhere with `Ctrl + U`, if you need to.

**Practical example:**

Suppose you want to delete five complete lines:

-   Place the cursor at the start of the first line.

-   Press `Esc + A`.

-   Move down with the ↓ arrow until you select the five lines.

-   Press `Ctrl + K`.

---

# Important tips

* If you get lost → press:

```
Ctrl + G
```

to see the help

* To see the manual:

```bash
man nano
```

---

# All the help from `Ctrl + G`

Below is the `Ctrl + G` help in a more understandable way:

---

# Nano Reference Guide

The **nano** editor is designed to emulate the functionality and ease of use of the UW Pico text editor. The interface consists of four main sections:

1.  **Top line:** Shows the program version, the name of the file being edited and whether it has been modified.
2.  **Main window:** Shows the file content.
3.  **Status line:** It is the third line from the bottom; shows important messages.
4.  **Shortcut lines:** The last two lines show the most used key combinations.

## 🗝️ Keyboard Conventions

To understand the key combinations:

*   **`^` (Ctrl):** Indicates the **Control** key. You can press `Ctrl` or `Esc` twice.
*   **`M-` (Meta):** Indicates the **Meta** key. It can be entered with the `Alt`, `Cmd` or `Esc` keys, depending on your keyboard configuration.
*   **Decimal codes:** If you press `Esc` twice and type a three-digit decimal code (between 000 and 255), it will enter the corresponding character.

---

## 📂 File and Output

| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`^G`** | `F1` | Show this help |
| **`^X`** | `F2` | Close current buffer / Exit nano |
| **`^O`** | `F3` | Write current buffer (or marked region) to disk |
| **`^R`** | `Ins` | Insert another file into the current buffer (or into a new buffer) |
| **`^S`** | | Save file without asking |

## ✂️ Editing, Cut and Paste

| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`^K`** | `F9` | Cut the current line (or marked region) and save it in the cutbuffer |
| **`^U`** | `F10` | Paste the cutbuffer contents at the cursor position |
| **`M-A`** | `^6` | Mark text from the current cursor position |
| **`M-6`** | `M-^` | Copy the current line (or marked region) and save it in the cutbuffer |
| **`M-T`** | | Cut from the cursor to the end of the file |
| **`M-Del`** | | Discard the current line (or marked region) |

## 🔍 Search and Replace

| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`^W`** | `F6` | Search forward for a string or regular expression |
| **`^Q`** | | Search backward for a string or regular expression |
| **`M-W`** | | Continue searching forward |
| **`M-Q`** | | Continue searching backward |
| **`^\`** | `M-R` | Replace a string or regular expression |
| **`^]`** | | Try to complete the current word |

## 📍 Cursor Navigation

### Basic Movement
| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`^B`** | `◂` | Move back one character |
| **`^F`** | `▸` | Move forward one character |
| **`^P`** | `▴` | Move to the previous line |
| **`^N`** | `▾` | Move to the next line |

### Movement by Words and Lines
| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`^◂`** | `M-Space` | Move back one word |
| **`^▸`** | `^Space` | Move forward one word |
| **`^A`** | `Home` | Go to the beginning of the current line |
| **`^E`** | `End` | Go to the end of the current line |

### Movement by Blocks and Screen
| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`^Y`** | `PgUp` | Move up one screen |
| **`^V`** | `PgDn` | Move down one screen |
| **`^▴`** | `M-7` | Move to the previous text block |
| **`^▾`** | `M-8` | Move to the next text block |

### Advanced Movement
| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`M-\`** | `^Home` | Go to the first line of the file |
| **`M-/`** | `^End` | Go to the last line of the file |
| **`M-(`** | `M-9` | Go to the beginning of the paragraph; then to the previous one |
| **`M-)`** | `M-0` | Go to the end of the paragraph; then to the next one |
| **`M-]`** | | Go to the matching bracket (bracket matching) |
| **`^C`** | `F11` | Show cursor position (line/column) |
| **`^/`** | `M-G` | Go to a specific line and column |

## 🛠️ Tools and Formatting

| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`^J`** | `F4` | Justify the current paragraph |
| **`M-J`** | | Justify the entire file |
| **`^T`** | | Execute a function or an external command |
| **`M-F`** | | Invoke a program to format/organize the buffer |
| **`F12`** | | Invoke the spell checker (if available) |
| **`M-B`** | | Invoke the syntax checker (if available) |
| **`M-D`** | | Count the number of lines, words and characters |

## ⌨️ Text Editing

| Shortcut | Alternative | Description |
| :--- | :--- | :--- |
| **`^I`** | `Tab` | Insert a tab (or indent marked lines) |
| **`^M`** | `Enter` | Insert a carriage return |
| **`^H`** | `Backspace` | Delete the character to the left of the cursor |
| **`^D`** | `Del` | Delete the character under the cursor |
| **`M-Bsp`** | `Shift-Del` | Delete backward from the cursor to the beginning of the word |
| **`^Del`** | | Delete forward from the cursor to the beginning of the next word |
| **`M-V`** | | Insert the next keystroke literally |
| **`M-}`** | | Indent the current line (or marked lines) |
| **`M-{`** | `Shift-Tab` | Unindent the current line (or marked lines) |
| **`M-3`** | | Comment/uncomment the current line (or marked lines) |

## ⚙️ Macros and Anchors

| Shortcut | Description |
| :--- | :--- |
| **`M-:`** | Start/stop macro recording |
| **`M-;`** | Run the last recorded macro |
| **`M-Ins`** | Place or remove an anchor on the current line |
| **`M-PgUp`** | Jump backward to the nearest anchor |
| **`M-PgDn`** | Jump forward to the nearest anchor |

## 🎛️ Configuration and Toggles (Enable/Disable)

These combinations enable or disable specific editor options.

| Shortcut | Option |
| :--- | :--- |
| **`^Z`** | Suspend the editor (back to the console) |
| **`^L`** | Redraw the current screen / Center the cursor line |
| **`M-Z`** | Hidden interface (Soft wrapping) |
| **`M-X`** | Help mode |
| **`M-C`** | Constant cursor position display |
| **`M-S`** | Soft wrapping of long lines |
| **`M-N`** | Line numbering |
| **`M-P`** | Show whitespace (spaces and tabs) |
| **`M-Y`** | Syntax highlighting |
| **`M-H`** | Smart Home key |
| **`M-I`** | Auto-indent |
| **`M-K`** | Cut from the cursor to the end of the line |
| **`M-L`** | Hard wrapping of long lines |
| **`M-O`** | Convert tab presses to spaces |
| **`M-M`** | Mouse support |
| **`M-◂`** | Switch to the previous file buffer |
| **`M-▸`** | Switch to the next file buffer |
| **`M-▴`** | `M--` : Scroll up one line without moving the text cursor |
| **`M-▾`** | `M-+` : Scroll down one line without moving the text cursor |

## Undo and Redo

| Shortcut | Description |
| :--- | :--- |
| **`M-U`** | Undo the last operation |
| **`M-E`** | Redo the last undone operation |

---

God bless you

---
