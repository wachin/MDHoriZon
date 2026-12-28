---
description: "y cada vez que enciendo la laptop y lo abro aparece el mensaje:"
tags:
  - vnote
  - kwallet
  - linux
  - kde
alternate: EN/VNote/20261208-VNote-Asks-for-kdewallet-Wallet/VNote-Asks-for-kdewallet-Wallet
---
 # VNote pide cada vez que se lo abre en Linux la cartera kdewallet
 
 Estoy usando VNote la versión 4.14.0:
 
[https://github.com/vnotex/vnote/releases/tag/v4.14.0](https://github.com/vnotex/vnote/releases/tag/v4.14.0)

y cada vez que enciendo la laptop y lo abro aparece el mensaje:
 
![](images/01-VNote-pide-kwallet.webp)

aquí pongo el texto:

"La aplicación «VNote» ha solicitado abrir la cartera «kdewallet». Introduzca la contraseña de esta cartera más abajo."

y la solución que hice fue los siguientes pasos:

## Crear una llave GPG

En la terminal poner:

```
gpg --gen-key
```

y se siguen los pasos que la terminal le va indicando, los cuales en la siguiente imagen los podrán ver:

![](images/02-creando-GPG-key-desde-la-terminal.webp)

y luego como tengo instalado el paquete:

```
sudo apt install kwalletmanager
```

entonces lo abro y borro la cartera kdewallet y esto se hace en:

Archivo > Borrar cartera...

![](images/03.borrando-cartera-en-kwalletmanager.webp)

y luego doy clic en:

Archivo > Nueva cartera...

y creo la cartera con el mismo nombre: 

kdewallet

y hay un momento en que pide elegir uno de estos cifrados:

- Clásico, archivo cifrado con blowfish
- Usar cifrado GPG, para una mejor protección

![](images/04-eligiendo-GPG.webp)

yo elegí GPG y al seguir como ya está creada esa llave aparece por defecto elegida y di seguir y luego después de cerrar VNote y abrirlo otra vez ya no pide nada

