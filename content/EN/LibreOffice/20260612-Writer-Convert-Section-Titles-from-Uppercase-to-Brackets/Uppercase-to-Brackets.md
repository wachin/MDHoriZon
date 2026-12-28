---
description: "If you work with Christian songs, songbooks, chord files or lyrics for worship groups, surely you have come across documents like…"
tags:
  - libreoffice
  - macros
  - chords
alternate: ES/LibreOffice/20260612-Writer-Convertir-titulos-con-Mayusculas-a-Corchetes/Mayusculas-a-Corchetes
---

# Macro for LibreOffice Writer that automatically converts section titles in songs with chords to brackets

![](images/Portada.webp)

If you work with Christian songs, songbooks, chord files or lyrics for worship groups, surely you have come across documents like this:

```
INTRO
G C G C D

VERSE
G               D
So greatly You loved the world...

PRE-CHORUS
G               D
Thank you, I give you thanks...

CHORUS x2
G D Em C
```

Although this format is perfectly functional, many projection applications, music programs and presentation systems use a more structured notation, where section names appear in square brackets:

```
[Intro]

[Verse]

[Pre-Chorus]

[Chorus x2]
```

Manually converting dozens or hundreds of songs can be a tedious task. That is why I developed a macro for LibreOffice Writer that does this work automatically.

## What does the macro do?

The macro goes through all the paragraphs in the document and detects lines that look like musical section titles:

* INTRO
* VERSE
* PRE-CHORUS
* CHORUS
* CHORUS x2
* BRIDGE
* INTERLUDE
* ENDING
* MINISTRATION
* SPONTANEOUS

And also any other title written entirely in uppercase.

When it finds one of these titles it converts it to the format:

```
[Title]
```

For example:

```
INTRO
```

becomes:

```
[Intro]
```

and

```
CHORUS x2
```

becomes:

```
[Chorus x2]
```

## The best part

The macro was designed to NOT modify chord lines.

For example:

```
G C G C D
```

or

```
G D Em C
```

remain exactly the same.

This prevents chords from being confused with section titles.

## Before and after

### Before

```
INTRO
G C G C D

VERSE
G               D
So greatly You loved the world...

CHORUS x2
G D Em C
```

### After

```
[Intro]
G C G C D

[Verse]
G               D
So greatly You loved the world...

[Chorus x2]
G D Em C
```

## How to install the Macro

Paste this macro:

```bash
Option Explicit

Sub ConvertirTitulosMayusculasACorchetes()
    Dim doc As Object, enum As Object, parrafo As Object
    doc = ThisComponent
    enum = doc.Text.createEnumeration()

    Do While enum.hasMoreElements()
        parrafo = enum.nextElement()

        If parrafo.supportsService("com.sun.star.text.Paragraph") Then
            Dim texto As String
            texto = Trim(parrafo.String)

            If EsTituloDeSeccion(texto) Then
                parrafo.String = "[" & FormatearTitulo(texto) & "]"
            End If
        End If
    Loop

    MsgBox "Listo. Se convirtieron los títulos.", 64, "Macro terminada"
End Sub

Function EsTituloDeSeccion(texto As String) As Boolean
    Dim t As String
    t = Trim(texto)

    If t = "" Then
        EsTituloDeSeccion = False
        Exit Function
    End If

    If Left(t, 1) = "[" And Right(t, 1) = "]" Then
        EsTituloDeSeccion = False
        Exit Function
    End If

    If Len(t) > 40 Then
        EsTituloDeSeccion = False
        Exit Function
    End If

    If EsLineaDeAcordes(t) Then
        EsTituloDeSeccion = False
        Exit Function
    End If

    EsTituloDeSeccion = (QuitarNumeros(t) = UCase(QuitarNumeros(t)))
End Function

Function EsLineaDeAcordes(t As String) As Boolean
    Dim partes() As String
    Dim i As Integer
    Dim palabra As String
    Dim total As Integer
    Dim acordes As Integer

    partes = Split(Trim(t), " ")
    total = 0
    acordes = 0

    For i = LBound(partes) To UBound(partes)
        palabra = Trim(partes(i))

        If palabra <> "" Then
            total = total + 1

            If EsAcorde(palabra) Then
                acordes = acordes + 1
            End If
        End If
    Next i

    If total > 0 And acordes = total Then
        EsLineaDeAcordes = True
    Else
        EsLineaDeAcordes = False
    End If
End Function

Function EsAcorde(p As String) As Boolean
    Dim raiz As String
    p = Trim(p)

    If p = "" Then
        EsAcorde = False
        Exit Function
    End If

    raiz = Left(p, 1)

    If InStr("ABCDEFG", raiz) = 0 Then
        EsAcorde = False
        Exit Function
    End If

    EsAcorde = True
End Function

Function FormatearTitulo(t As String) As String
    Dim partes() As String
    Dim i As Integer
    Dim palabra As String
    Dim resultado As String

    t = LCase(Trim(t))
    partes = Split(t, " ")

    For i = LBound(partes) To UBound(partes)
        palabra = partes(i)

        If palabra <> "" Then
            palabra = UCase(Left(palabra, 1)) & Mid(palabra, 2)

            If resultado = "" Then
                resultado = palabra
            Else
                resultado = resultado & " " & palabra
            End If
        End If
    Next i

    resultado = Replace(resultado, "Pre-coro", "Pre-Coro")
    resultado = Replace(resultado, "Pre Coro", "Pre-Coro")
    resultado = Replace(resultado, "X2", "x2")
    resultado = Replace(resultado, "X3", "x3")
    resultado = Replace(resultado, "X4", "x4")

    FormatearTitulo = resultado
End Function

Function QuitarNumeros(t As String) As String
    Dim i As Integer
    Dim c As String
    Dim r As String

    For i = 1 To Len(t)
        c = Mid(t, i, 1)

        If InStr("0123456789xX ", c) = 0 Then
            r = r & c
        End If
    Next i

    QuitarNumeros = r
End Function
```

in LibreOffice Writer as follows:

**Tools → Macros → Organize Macros → Basic → Organizer**

in this window click on:

**My Macros → New**

give the module a name and click "OK"

| --- Here in this window you paste the macro --- |

and save

Then run:

**Tools → Macros → Run Macro → My Macros → Standard → your module → ConvertirTitulosCancionACorchetes**

---

## Why was it useful to me?

I have a large collection of songs with chords in DOCX format. Many of them come from different sources and use section names written in uppercase.

I needed a quick method to standardize the format and later be able to use other editing, projection or lyric and chord processing programs.

With this macro I can convert entire documents in seconds.

## LibreOffice is still a great tool

We often think of LibreOffice only as a free alternative to Microsoft Office, but its macro system lets you automate very specific tasks that can save hours of work.

In this case, a repetitive task that would normally take several minutes per song is solved with a single click.

---

God bless you

---

## References

**LibreOffice Basic Programming Guide**  
[https://wiki.documentfoundation.org/Documentation/BASIC_Guide](https://wiki.documentfoundation.org/Documentation/BASIC_Guide)  

**LibreOffice Macros Explained**  
[https://help.libreoffice.org/latest/es/text/sbasic/shared/main0000.html](https://help.libreoffice.org/latest/es/text/sbasic/shared/main0000.html)  

**LibreOffice API Reference**  
[https://api.libreoffice.org/](https://api.libreoffice.org/)  

**LibreOffice Writer Guide**  
[https://documentation.libreoffice.org/en/english-documentation/](https://documentation.libreoffice.org/en/english-documentation/)  

**The Document Foundation - LibreOffice**  
[https://www.libreoffice.org/](https://www.libreoffice.org/)  

**LibreOffice Community Wiki**  
[https://wiki.documentfoundation.org/](https://wiki.documentfoundation.org/)  
