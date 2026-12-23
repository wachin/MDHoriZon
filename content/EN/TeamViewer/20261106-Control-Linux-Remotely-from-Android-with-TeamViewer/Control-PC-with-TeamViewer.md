---
description: "Sometimes we need to access our computer from another place, whether to check files, run programs, perform tasks…"
tags:
  - debian
  - linux
  - android
alternate: ES/TeamViewer/20261106-Controlar-remotamente-un-ordenador-sin-que-TeamViewer-pregunte-confirmación/Controlar-PC-con-TeamViewer
---
# How to remotely control Linux Debian 12 from an Android phone with TeamViewer without another person's intervention

![](images/imagen1.webp)

[maketecheasier.com](https://www.maketecheasier.com/control-linux-computer-from-mobile-phone/)

Tutorial · Linux Debian 12 · Android · TeamViewer

## Introduction

Sometimes we need to access our computer from another place, whether to check files, run programs, perform administrative tasks, or solve a problem.

One of the tools that makes this possible is TeamViewer. However, when using the usual remote connection mode, someone may need to be in front of the computer to accept the access request.

Fortunately, TeamViewer has a feature called Easy Access, which lets you connect to a previously configured computer without another person having to accept the connection and without entering an additional password each time.

In this tutorial we will see how to configure TeamViewer on Linux Debian 12 to control the computer from an Android phone, even when we are far from home.

## 1. Requirements

Before starting, we need the following:

- A computer with Linux Debian 12.
- An Internet connection on the computer.
- An Android phone with an Internet connection.
- TeamViewer installed on Debian.
- The TeamViewer Remote Control application installed on Android.
- A TeamViewer account created using email and password.

Important: In this procedure we will use a traditional TeamViewer account, without relying on Google, Microsoft, or Apple authentication buttons.

## 2. Create a TeamViewer account

This is one of the most important steps in the procedure.

To create the account, we must go to the following address:

[https://account.teamviewer.com/](https://account.teamviewer.com/)

Activate your Remote Management License

![](images/imagen2.webp)

[teamviewer.com](https://www.teamviewer.com/en/global/support/knowledge-base/teamviewer-remote/remote-management/activate-your-remote-management-license/)

On the registration page we will find different options to sign in or create an account:

- Continue with Microsoft.
- Continue with Google.
- Continue with Apple.

In this procedure we will not use any of those options.

Instead, we must enter an email address directly and press Continue.

Then:

1. We enter an email address.
2. We create a password.
3. We follow the instructions that appear on screen.
4. We complete email verification if requested.
5. We finish registration.

This way we will have a TeamViewer account that directly uses our email and password, without depending on third-party authentication.

Note: If an email address is already linked to an account that uses external authentication, it is better to use another address to create the new traditional account.

## 3. Sign in to TeamViewer from Debian 12

Once our account is created, we must open TeamViewer on the Linux computer.

In the program interface:

1. We look for the user icon, located on the left side.
2. We click on it.
3. We enter the email of our new account.
4. We enter the password.
5. We sign in.

[Activate your Remote Worker(s)](https://images.openai.com/static-rsc-4/5jlLUdAhfXLUf7at0sgOvrWLv8DqTbkgHUXNEMa08aWeXajB9rJ60YfyKkcDQoEAmwx75cUuFvN3GIyAhj_Umg_coVV-d-JEUcF3YuFzmveYjtbaAr-6RGjf_H-8aDdTvGMkrIRJlp58D2y6HeUkB3YKWVtiiA2OsuF0yRAKIhI?purpose=inline)

![imagen3.jpeg](images/imagen3.webp)

[teamviewer.com](https://www.teamviewer.com/en/global/support/knowledge-base/teamviewer-classic/licensing/license-activation/activate-your-remote-worker-s/)

If the data is correct, TeamViewer will sign in with our new account.

## 4. Configure unattended access (Easy Access)

Now we are going to configure the computer so it can receive remote connections without needing another person's intervention.

In TeamViewer, we must go to the top menu:

Extras → Options → Security

![imagen4.jpeg](images/imagen4.webp)

[community.teamviewer.com](https://community.teamviewer.com/English/discussion/114616/grant-easy-access-please-help)

In the Security tab we will find a section called:

Options for access to this computer

Inside it appears the section:

Unattended access

And the option:

Grant easy access to user

This feature allows the authorized TeamViewer account to connect to the device securely without needing to enter additional passwords.

When selecting this option, a window similar to the following will appear:

![imagen5.jpeg](images/imagen5.webp)

[community.teamviewer.com](https://community.teamviewer.com/Portuguese/kb/articles/108689-configure-o-acesso-nao-supervisionado)

The window requests the following data:

- Email address.
- Password.
- "Grant easy access" checkbox.
- "Assign to account" button.

We must enter the credentials of the account we just created and check the Grant easy access checkbox.

Then we press the button to assign the device.

Linux system authorization

During this procedure, TeamViewer may ask for the Linux superuser or administrator password.

This is normal: the system needs administrative authorization to perform certain configuration and device assignment operations.

We enter our administrator password and continue.

Once the procedure is completed, the computer will be associated with our TeamViewer account.

## 5. Install TeamViewer on Android

Now we must prepare the phone from which we will control the computer.

How to Remote Control Android Phone from Your PC Easily

![imagen6.jpeg](images/imagen6.webp)

TeamViewer Remote Control

It is the application that lets you control other devices from Android.

[Download from Google Play](https://play.google.com/store/apps/details?id=com.teamviewer.teamviewer.market.mobile\)

If we already had the application installed, we can use it. If we had problems with a previous session, we can sign out and sign in again with the new account.

The steps are:

1. We open TeamViewer Remote Control.
2. We sign in with the email and password of our new account.
3. We go to the Devices section.
4. We look for our computer under My computers.

![imagen7.jpeg](images/imagen7.webp)

## 6. Connect to the Linux computer from the phone

Once our computer is located in the device list, we simply have to select it.

Then we press:

Connect

![imagen8.jpeg](images/imagen8.webp)

If the configuration was done correctly, TeamViewer will establish the connection directly, without asking for an additional password and without anyone having to accept the request from the Linux computer.

Remote access configured

Now we will be able to view and control the Debian 12 desktop from our Android phone.

We will be able to use the virtual keyboard, the mouse, and touch controls to interact with the computer.

## 7. Important considerations

For remote access to work when we are away from home, we must take into account some conditions:

- The Linux computer must remain turned on.
- It must have an Internet connection.
- The TeamViewer service must be running.
- We must not allow the computer to suspend if we need to access it at any time.
- The TeamViewer account must remain authorized on the device.

On Debian we can check the service status from a terminal:

```
systemctl status teamviewerd
```

We can also check that it starts automatically:

```
sudo systemctl enable teamviewerd
```

Security recommendation: Protect your TeamViewer account with two-factor authentication. Do not share your credentials and avoid granting access through shared groups to people who are not trusted.

## Conclusion

TeamViewer offers a very practical solution for those who need to control their Linux computers remotely.

Thanks to the Easy Access feature, it is possible to access a Debian 12 computer from an Android phone without depending on another person being present to accept the connection.

The most interesting thing is that, once the initial configuration is done, it is enough to open TeamViewer on the phone, go to the Devices section, select our computer, and press Connect.

This way we can administer our Linux machine from anywhere we have an Internet connection.

## 8. Procedure summary

## Configuration outline

1. Create a traditional TeamViewer account

   Use email and password, without Google, Microsoft, or Apple authentication.

2. Sign in on Debian 12

   Access from the user icon in TeamViewer.

3. Enable Easy Access

   Extras → Options → Security → Grant easy access.

4. Assign the computer

   Enter the credentials and authorize the operation with the Linux administrative password if requested.

5. Sign in from Android

   Use the same TeamViewer account.

6. Connect to the computer

   Devices → My computers → Select computer → Connect.

Done! Remote access without in-person confirmation.

### A suggestion for your blog

I recommend adding a small note at the end of the article:

> This tutorial was prepared and tested using Linux Debian 12, TeamViewer 15.83.3, and an Android device. TeamViewer's options and appearance may vary depending on the installed version.

This way readers will know the environment in which the procedure was verified.

I also recommend keeping this experience as a standalone tutorial: the most valuable solution you found was creating a traditional account with email and password, instead of using external authentication providers. That is precisely the detail that can help other Linux users who run into the same problem.
