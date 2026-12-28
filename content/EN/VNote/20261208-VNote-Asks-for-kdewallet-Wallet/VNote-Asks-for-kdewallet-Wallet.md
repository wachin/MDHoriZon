---
description: "and every time I turn on the laptop and open it, the message appears:"
tags:
  - vnote
  - kwallet
  - linux
  - kde
alternate: ES/VNote/20261208-VNote-solucita-cartera-kdewallet/VNote-pide-cartera-kdewallet
---
 # VNote asks for the kdewallet wallet every time it is opened on Linux
 
 I am using VNote version 4.14.0:
 
[https://github.com/vnotex/vnote/releases/tag/v4.14.0](https://github.com/vnotex/vnote/releases/tag/v4.14.0)

and every time I turn on the laptop and open it, the message appears:
 
![](images/01-VNote-pide-kwallet.webp)

here I put the text:

"The application "VNote" has requested to open the wallet "kdewallet". Enter the password for this wallet below."

and the solution I came up with was the following steps:

## Create a GPG key

In the terminal type:

```
gpg --gen-key
```

and follow the steps that the terminal indicates, which you can see in the following image:

![](images/02-creando-GPG-key-desde-la-terminal.webp)

and then, since I have the package installed:

```
sudo apt install kwalletmanager
```

I open it and delete the kdewallet wallet, and this is done in:

File > Delete Wallet...

![](images/03.borrando-cartera-en-kwalletmanager.webp)

and then I click:

File > New Wallet...

and I create the wallet with the same name: 

kdewallet

and there is a moment when it asks you to choose one of these encryption types:

- Classic, blowfish-encrypted file
- Use GPG encryption, for better protection

![](images/04-eligiendo-GPG.webp)

I chose GPG and when continuing, since that key is already created, it appears selected by default, and I clicked Continue, and then after closing VNote and opening it again it no longer asks for anything
