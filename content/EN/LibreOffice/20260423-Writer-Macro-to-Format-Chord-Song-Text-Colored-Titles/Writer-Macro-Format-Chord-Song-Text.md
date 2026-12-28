---
description: "Here I have a (very well-known) song with chords:"
tags:
  - libreoffice
  - macros
  - chords
alternate: ES/LibreOffice/20260423-Writer-Macro-para-formatear-texto-de-canciones-títulos-a-colores/Writer-Macro-para-formatear-texto-de-canciones-títulos-a-colores
---

# LibreOffice Writer Macro to format chord song text with brackets, colored titles

Here I have a (very well-known) song with chords:

```
Señora Señora
Denisse de Kalafe

Acordes:
B7sus4  x24200
Dsus4   xx0233
Dsus2   xx0230

Tono: D

[Intro]
D  Dsus4  D  Dsus2
D  Dsus4  D  Dsus2

|-2-----3---------3--2-----0---|
|---3------3-----------3-------|
|-----2------2-----------2-----|
|------------------------------|
|------------------------------|
|------------------------------|

[Verso I]
   D                  F#7
A ti que me diste tu vida,
                Bm   Am7 D7
tu amor y tu espacio
   G                      A
A ti que cargaste en tu vientre
            D     Am7 D7
dolor y cansancio
   G                  A
A ti que peleaste con uñas y dientes
    F#7                    Bm
Valiente en tu casa y en cualquier lugar
   E                   E7
A ti rosa fresca de abril
   G             A7
A ti mi fiel querubin

[Verso II]
   D                F#7
A ti te dedico mis versos,
                Bm    Am7 D7
mi ser, mis victorias
   G                 A
A ti mis respetos Señora,
         D     Am7 D7
Señora, Señora
   G                    A
A ti, mi guerrera invencible
   F#7                Bm
A ti, luchadora incansable
   E7               A7
A ti, mi amiga constante
              D    G A7
de todas las horas

[Verso III]
    D                     F#7
Su nombre es un nombre comun,
               Bm   Am7 D7
como las Margaritas
  G                 A
Siempre mi poca presencia
                 D    Am7 D7
constante en mi mente
   G                    A
Y para no hacer tanto alarde
F#                  Bm
Esa mujer de quien hablo
    G                  A
Es linda mi amiga, gaviota
                  D    A
Su nombre es: mi Madre

[Verso I]
   D                  F#7
A ti que me diste tu vida,
                Bm   Am7 D7
tu amor y tu espacio
   G                      A
A ti que cargaste en tu vientre
            D     Am7 D7
dolor y cansancio
   G                  A
A ti que peleaste con uñas y dientes
    F#7                    Bm
Valiente en tu casa y en cualquier lugar
   G
A ti rosa fresca de abril
   G             A7
A ti mi fiel querubin

[Verso II]
   D                F#7
A ti te dedico mis versos,
                Bm    Am7 D7
mi ser, mis victorias
   G                 A
A ti mis respetos Señora,
         D     Am7 D7
Señora, Señora
   G                    A
A ti, mi guerrera invencible
   F#7                Bm
A ti, luchadora incansable
   E7               A7
A ti, mi amiga constante
              D    G A7
de todas las horas

|-2-----3-------3--2---0----2-|
|--3-----3----------3-------3-|
|---2-----2----------2------2-|
|---------------------------0-|
|---------------------------0-|
|---------------------------0-|
```

and I am editing it in LibreOffice:

![](images/01-LibreOffice-con-la-canción-que-quiero-formatear.webp)

This is a macro to format the text as follows:

- The first two lines, where the title and the singer's name are, will be set to red and bold
- On each line where the brackets "[]" are, everything inside them will be set to color #1C99E0 and bold


The following is the **LibreOffice Basic macro**:

```basic
Sub FormatearCancion
    Dim doc As Object
    Dim text As Object
    Dim cursor As Object
    Dim lineas() As String
    Dim contenido As String
    Dim i As Integer
    Dim pos As Long
    Dim inicio As Long
    Dim fin As Long

    doc = ThisComponent
    text = doc.Text
    contenido = text.String
    lineas = Split(contenido, Chr(10))

    ' Format first line: title
    If UBound(lineas) >= 0 Then
        FormatearRango 0, Len(lineas(0)), RGB(255, 0, 0)
    End If

    ' Format second line: singer
    If UBound(lineas) >= 1 Then
        FormatearRango Len(lineas(0)) + 1, Len(lineas(1)), RGB(255, 0, 0)
    End If

    ' Format texts between brackets
    pos = 1
    Do
        inicio = InStr(pos, contenido, "[")
        If inicio = 0 Then Exit Do

        fin = InStr(inicio, contenido, "]")
        If fin = 0 Then Exit Do

        FormatearRango inicio - 1, fin - inicio + 1, RGB(28, 153, 224)

        pos = fin + 1
    Loop
End Sub

Sub FormatearRango(posInicio As Long, largo As Long, colorTexto As Long)
    Dim doc As Object
    Dim cursor As Object

    doc = ThisComponent
    cursor = doc.Text.createTextCursor()

    cursor.gotoStart(False)
    cursor.goRight(posInicio, False)
    cursor.goRight(largo, True)

    cursor.CharWeight = com.sun.star.awt.FontWeight.BOLD
    cursor.CharColor = colorTexto
End Sub
```

# To test it in LibreOffice Writer

In LibreOffice 7.4 in the following options:

`Tools > Organize Macros > BASIC`

![](images/03-Herramientas---Macros---Organizar-macros---BASIC.webp)

and click on `New` and the following window will appear and you give it a name:

```text
FormatearCancion
```
![](images/03.2-Poner-nombre-FormatearCancion.webp)

and the following LibreOffice Basic instance appears:

![](images/04.2-Mis-macros-y-dialogos.standard-LibreOffice-Basic.webp)

there this content appears: 

```basic
REM  *****  BASIC  *****

Sub Main

End Sub
```

delete all that content, and replace it completely with the macro

Then:

1. Save.
2. Go back to the document.
3. Go to:

```text
Tools → Macros → Run Macro
```

4. Find and click to expand:

   * `My Macros`
   
and it will show:

   * `Standard`
   
and click to expand it and there will be the name of the module we gave it:

   * `FormatearCancion`

5. Select:

```
FormatearCancion
```

and also in the right section select (although it should already be selected by default):

```
FormatearCancion
```

6. Press:

```
Run
```

![](images/05-Ejecutar-la-Macro.webp)

but if it does not appear like that, it may appear like this:

![](images/05.2-Ejecutar-la-Macro.webp)

And it should automatically format the song file, leaving it like this:

![](images/06-Ejecución-correcta,-documento-de-LibreOffice-formateado.webp)

Afterwards a button can be added from:

```text
Tools → Customize → Toolbars
```

Yes, it can be converted into an `.oxt` extension, but first it is convenient to test the macro to confirm that the formatting ends up exactly as you want.
