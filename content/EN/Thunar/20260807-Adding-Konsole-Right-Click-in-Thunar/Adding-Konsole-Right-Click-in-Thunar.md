---
description: "Thunar is the Xfce desktop file manager and has a very useful feature called Custom Actions, which…"
tags:
  - debian
  - ubuntu
  - mx-linux
  - linux
alternate: ES/Thunar/20260807-Añadiendo-Konsole-clic-derecho-en-Thunar/Añadiendo-Konsole-clic-derecho-en-Thunar
---
# How to add “Open Konsole Here” to Thunar's right-click menu

![](images/Portada.webp)

Thunar is the Xfce desktop file manager and has a very useful feature called **Custom Actions**, which lets us add our own commands to the context menu that appears when you right-click.

In this tutorial we will create an action called **“Open Konsole Here”**, so that we can right-click inside any directory open in Thunar and immediately open the **Konsole** terminal in that same location.

For example, if in Thunar we are located in:

```text
/home/usuario/Dev/mi-proyecto/build/
```

when we right-click and select:

**Open Konsole Here**

Konsole will open directly in:

```text
/home/usuario/Dev/mi-proyecto/build/
```

This is especially useful for programming, building projects, Git and, in general, for any task that requires working with the terminal frequently.

---

## 1. Requirements

We need to have installed:

* **Thunar**
* **Konsole**

On Debian, Ubuntu, MX Linux and derived distributions we can install Konsole with:

```bash
sudo apt install konsole
```

We can check that it is available by running:

```bash
konsole
```

---

## 2. Open Thunar's custom actions

We open **Thunar**.

In the top menu we go to:

**Edit → Configure Custom Actions...**

The window where Thunar lets you manage the actions that appear in the context menu will open.

We click the button:

**+**

to create a new custom action.

---

## 3. Create the “Open Konsole Here” action

In the **Basic** tab we configure the fields as follows:

**Name:**

```text
Open Konsole Here
```

**Description:**

```text
Open Konsole in this location
```

**Command:**

```bash
for f in %F; do konsole --workdir "$f"; done
```

We can also select an icon related to a terminal. Depending on the icon theme installed we can search for, for example:

```text
konsole
```

or:

```text
utilities-terminal
```

![AVvXsEhNQ7_qw3kgaMe3lzwW4_i3kZkabuWCq3-MkDxJZlE8nwnNL0ouHB31lkqP6eR0Vde2T1ZSJSQdDqe47KMigv_y3Ah05MHz12M2h6k7hh6kg79BZDwIO7hD6P1zBJdcpQ6rSAB2okVOnYqU5Mxzc6B1UKKov_a0Y1yxLqR50u6QONr9UUCN6rn0c8CsXts=s1600-rw](Añadiendo%20Konsole%20clic%20derecho%20en%20Thunar_assets/DseJnw)


---

## 4. Configure the appearance conditions

Now we go to the tab:

**Appearance Conditions**

In **File Pattern** we leave:

```text
*
```

And we enable the option corresponding to:

[*] **Directories**

Then we save the action, click **OK**

![AVvXsEjuDhWzGErMSjLQWtCXYI9YY-xxc63drbcmCacJKb_6d2f74N3A3j0MFCBINlDqerg8OKS3YQX1KEHRuOfT9SQDRoEb72s7YK_KntAuwtxXi4EI2lGOn6gxaFXeZ3Xq6MW9S4YTC9wlZZ8BO5WfKX71HhY476yNhY1enMjTK0yDb59d7E6pcML2cxjzdyo=s1600-rw](Añadiendo%20Konsole%20clic%20derecho%20en%20Thunar_assets/okoMqj)

---

## 5. Test “Open Konsole Here”

Now we navigate normally with Thunar.

Suppose we are inside the directory:

```text
/home/usuario/Dev/mi-proyecto/build/
```

We **right-click on an empty space** inside the Thunar window.

The context menu should show:

**Open Konsole Here**

We click on the option and Konsole will open directly in:

```text
/home/usuario/Dev/mi-proyecto/build/
```

We can check it by typing in Konsole:

```bash
pwd
```

The terminal should show:

```text
/home/usuario/Dev/mi-proyecto/build
```

---

## 6. What does the command do?

The command used is:

```bash
for f in %F; do konsole --workdir "$f"; done
```

Let's break it down to understand it better.

### `%F`

`%F` is one of the special parameters that Thunar provides to custom actions.

It represents the files or directories provided by Thunar to the action.

Thunar's official documentation uses precisely `%F` in its **Open terminal here** example.

### `for f in %F`

This part loops through the locations that Thunar provides:

```bash
for f in %F
```

Each location is temporarily stored in the variable:

```bash
$f
```

### `konsole --workdir "$f"`

Then we run:

```bash
konsole --workdir "$f"
```

The option:

```text
--workdir
```

tells Konsole what its initial working directory should be.

That is why Konsole opens directly in the corresponding directory.

The quotes in:

```bash
"$f"
```

are important because they allow paths containing spaces to be handled correctly.

Finally:

```bash
done
```

ends the loop.

---

## 7. Why not simply use `%d`?

Initially we might think of using a simpler command:

```bash
konsole --workdir %d
```

However, in certain situations this can open Konsole **one directory back**.

For example, if Thunar is located in:

```text
/home/usuario/Dev/mi-proyecto/build/
```

we could end up with Konsole open in:

```text
/home/usuario/Dev/mi-proyecto/
```

In contrast, in our tests the following command works correctly by using the information Thunar provides through `%F`:

```bash
for f in %F; do konsole --workdir "$f"; done
```

Furthermore, this form follows the same pattern recommended by Thunar's official documentation for working safely with multiple arguments:

```bash
for f in %F; do cmd "$f"; done
```

Therefore we will use this variant adapted specifically to **Konsole**.

---

## 8. Comparison with Thunar's official example

Thunar's official documentation provides the following command as an example for **Open terminal here**:

```bash
for f in %F; do exo-open --working-directory "$f" --launch TerminalEmulator; done
```

This command opens the **default terminal emulator** configured in the environment.

We have adapted it so that it always uses **Konsole** specifically:

```bash
for f in %F; do konsole --workdir "$f"; done
```

Thus it does not matter which terminal emulator is the desktop's default: the action will open **Konsole**.

---

## Final configuration

Our custom action can be summarized like this:

**Name:**

```text
Open Konsole Here
```

**Description:**

```text
Open Konsole in this location
```

**Command:**

```bash
for f in %F; do konsole --workdir "$f"; done
```

**File Pattern:**

```text
*
```

**Condition:**

```text
Directories
```

With this we will have the **Konsole terminal integrated directly into Thunar's context menu**, letting us quickly open a terminal in the directory where we are working.

---

## Official documentation

This procedure is based on the **Custom Actions** system included officially in Thunar.

The official documentation explains both how to create custom actions and how to use `%F`, and provides a specific example called **Open terminal here**.

**Xfce/Thunar official documentation:**

[https://docs.xfce.org/xfce/thunar/custom-actions](https://docs.xfce.org/xfce/thunar/custom-actions)
