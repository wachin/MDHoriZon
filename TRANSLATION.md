# Translation tracker (ES → EN)

This file records the Spanish-to-English translation of `content/ES/` into `content/EN/`.

## Folder glossary

Use these names consistently for program folders under `content/EN/`. Do not rename folders that already exist in `content/EN/`.

| ES folder               | EN folder               |
| ----------------------- | ----------------------- |
| Android                 | Android                 |
| Android-Studio          | Android-Studio          |
| AppImage                | AppImage                |
| Audacity                | Audacity                |
| AV-Linux                | AV-Linux                |
| deb                     | deb                     |
| Desarrollo              | Development             |
| FFmulticonverter        | FFmulticonverter        |
| Firefox                 | Firefox                 |
| Fluxbox                 | Fluxbox                 |
| Fuentes                 | Fonts                   |
| Gimp                    | GIMP                    |
| git                     | git                     |
| GitLab                  | GitLab                  |
| Go                      | Go                      |
| Google                  | Google                  |
| Google Chrome           | Google-Chrome           |
| Iconos                  | Icons                   |
| Inkscape                | Inkscape                |
| Inteligencia-Artificial | Artificial-Intelligence |
| JACK                    | JACK                    |
| JDwonloader             | JDownloader             |
| Kate                    | Kate                    |
| KDE                     | KDE                     |
| Ksnip                   | Ksnip                   |
| Kwallet                 | KWallet                 |
| LibreOffice             | LibreOffice             |
| Linux-junto-a-Windows   | Linux-next-to-Windows   |
| LSP-Server              | LSP-Server              |
| macOS                   | macOS                   |
| Markdown                | Markdown                |
| MarkText                | MarkText                |
| Mermaid                 | Mermaid                 |
| nano                    | nano                    |
| node                    | node                    |
| PDF                     | PDF                     |
| PeaZip                  | PeaZip                  |
| Python                  | Python                  |
| Qt-Creator              | Qt-Creator              |
| Salsa-Debian            | Salsa-Debian            |
| TeamViewer              | TeamViewer              |
| Teclado                 | Keyboard                |
| Tema-de-iconos          | Icon-Theme              |
| Thunar                  | Thunar                  |
| Timidity                | Timidity                |
| Touchpad                | Touchpad                |
| USB                     | USB                     |
| Varios                  | Miscellaneous           |
| vectorcraft             | Vectorcraft             |
| VirtualBox              | VirtualBox              |
| Visual-Studio-Code      | Visual-Studio-Code      |
| VMware                  | VMware                  |
| VNote                   | VNote                   |
| Warp                    | Warp                    |
| WPS-Office              | WPS-Office              |

## Technical glossary

| Spanish                      | English               |
| ---------------------------- | --------------------- |
| agente IA / agente de código | AI agent / code agent |
| archivo                      | file                  |
| atajo                        | shortcut              |
| bote de pintura interactiva  | Live Paint Bucket     |
| buscatrazos                  | Pathfinder            |
| cartera                      | wallet                |
| contorno / trazado           | outline / path        |
| cuentagotas                  | Eyedropper            |
| degradado                    | gradient              |
| entorno                      | environment           |
| fuente tipográfica           | font / typeface       |
| guías inteligentes           | Smart Guides          |
| lanzar / abrir               | launch / open         |
| llave GPG                    | GPG key               |
| máscara de recorte           | clipping mask         |
| malla                        | mesh                  |
| mesa de trabajo              | artboard              |
| muestras                     | swatches              |
| nodo                         | node                  |
| panel Apariencia             | Appearance panel      |
| pasos especificados          | Specified Steps       |
| pluma                        | Pen                   |
| relleno                      | fill                  |
| resaltado                    | highlighting          |
| selección directa            | Direct Selection      |
| símbolo                      | symbol                |
| trazo                        | stroke                |
| trayecto                     | path                  |
| variables de entorno         | environment variables |

## Progress table

Status values: `done` (translated and verified), `pending`, `draft` (skipped).

| ES path                                                                                                                                              | EN path                                                                                                                              | Status | Notes                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content/ES/JACK/20201005-Instalar-JACK-y-usar-Kernel-RT/Instalar-JACK.md`                                                                           | `content/EN/JACK/20201005-Instalar-JACK-y-usar-Kernel-RT/install-JACK.md`                                                            | done   | Pre-existing translation.                                                                                                                                                                                                                                                                                                                          |
| `content/ES/Inteligencia-Artificial/Entorno-AI/20260826-Entorno-Linux-para-Angentes-IA/Entorno_Linux_Para_Agentes_IA.md`                             | `content/EN/Artificial-Intelligence/AI-Environment/20260826-artificial-intelligence-environment/AI-Environment.md`                   | done   | Pre-existing translation.                                                                                                                                                                                                                                                                                                                          |
| `content/ES/vectorcraft/20261215-Manual-de-uso-de-Inkscape-a-Illustrator/manual-illustrator.md`                                                      | `content/EN/Vectorcraft/20261215-Inkscape-to-Illustrator-Manual/Inkscape-to-Illustrator-Manual.md`                                   | done   | Batch 1. Illustrator UI labels translated to English; "Por ladrillo" → "Brick by Row" and "Por hexágono" → "Hex by Row" verified against Illustrator documentation; "Objetos dinámicos" → "Dynamic Objects" could not be verified and remains a best guess.                                                                                        |
| `content/ES/vectorcraft/20261211-Resaltado-rosado-texto-al-abrir-SVG-Vectorcraft-x-falta-de-fuentes-originales/vectorcraft-falta-de-fuentes-orig.md` | `content/EN/Vectorcraft/20261211-Pink-Highlight-When-Opening-SVG-Vectorcraft-Missing-Fonts/Vectorcraft-Missing-Fonts.md`             | done   | Batch 1. Broken image path in ES fixed on 2026-12-23 to `images/03-Texto-Buscar-fuente.webp` (was `vectorcraft-falta-de-fuentes-orig_assets/03-Texto-Buscar-fuente.png`). Vectorcraft UI labels ("Highlight Substituted Fonts", "Type → Find Font") are the ones already written in the original. Some screenshots contain Spanish interface text. |
| `content/ES/Kwallet/20261211-configurar-kwallet-en-no-y-si-kde-OS/Configurar-la-cartera-KWallet-en-sistemas-no-KDE.md`                               | `content/EN/KWallet/20261211-Configure-KWallet-in-Non-KDE-and-KDE-Systems/Configure-KWallet-in-Non-KDE-Systems.md`                   | done   | Batch 1. ES typos corrected on 2026-12-23 ("Viper-Broser" → "Viper-Browser", "solicidado" → "solicitado", "escrbir" → "escribir", "creela" → "créela", accents, and the doubled `.html.html` link). Quoted UI messages were translated from the Spanish text; the original English wording may differ. Screenshots contain Spanish text.           |
| `content/ES/VNote/20261208-VNote-solucita-cartera-kdewallet/VNote-pide-cartera-kdewallet.md`                                                         | `content/EN/VNote/20261208-VNote-Asks-for-kdewallet-Wallet/VNote-Asks-for-kdewallet-Wallet.md`                                       | done   | Batch 1. Quoted UI messages were translated from the Spanish text; the original English wording may differ. Screenshots contain Spanish text.                                                                                                                                                                                                      |
| `content/ES/LibreOffice/20261130-lanzar-LibreOffice-Draw-en-inglés-desde-la-terminal/libreoffice-en-inglés-comando.md`                               | `content/EN/LibreOffice/20261130-Launch-LibreOffice-Draw-in-English-from-Terminal/LibreOffice-Draw-in-English.md`                    | done   | Batch 1. No issues found.                                                                                                                                                                                                                                                                                                                          |
| `content/ES/KDE/20261125-en-AV-Linux-MXe-al-usar-el-tema-oscuro-en-qt6ct-no-funciona/qt6ct-no-funciona-en-Debian-13.md`                              | `content/EN/KDE/20261125-qt6ct-Does-Not-Work-with-Dark-Theme-in-AV-Linux-MXe/qt6ct-Does-Not-Work-in-Debian-13.md`                    | done   | Batch 2. No issues found.                                                                                                                                                                                                                                                                                                                          |
| `content/ES/Desarrollo/20261121-Xq-algunos-repo-tienen-src/repos-con-src.md`                                                                         | `content/EN/Development/20261121-Why-Some-GitHub-Repositories-Have-a-src-Folder/Repositories-with-src.md`                            | done   | Batch 2. Placeholder names inside code blocks (`mi-proyecto`, `mi_paquete`, `modulo.py`, etc.) were kept unchanged; tree comments and the prose prompt templates were translated.                                                                                                                                                                  |
| `content/ES/Fluxbox/20261114-Reducir-tamaño-fuentes-pantalla-1360x768/Xresources-Fluxbox.md`                                                         | `content/EN/Fluxbox/20261114-Reduce-Font-Size-on-1360x768-Screens/Xresources-Fluxbox.md`                                             | done   | Batch 2. Code block comments translated; commands unchanged.                                                                                                                                                                                                                                                                                       |
| `content/ES/Inteligencia-Artificial/Microsoft-Designer/20261112-Cómo-pedirle-a-una-IA-prompts-paraMicrosoft-Designer/Designer-IA-Promt.md`           | `content/EN/Artificial-Intelligence/Microsoft-Designer/20261112-Ask-an-AI-for-Microsoft-Designer-Prompts/Designer-AI-Prompts.md`     | done   | Batch 2. Prompt template translated to English; placeholders localized. No issues found.                                                                                                                                                                                                                                                           |
| `content/ES/Inteligencia-Artificial/REA/20261107-Instalar-REA-y-herramienta-para-APK-en-Linux/REA-APK-Linux.md`                                      | `content/EN/Artificial-Intelligence/REA/20261107-Install-REA-and-APK-Tool-for-Linux/REA-APK-Linux.md`                                | done   | Batch 2. Commands and paths kept unchanged, including the Spanish path `~/Descargas/` and the example paths `/home/tu-usuario/...` and `/ruta/a/tu/app.apk`.                                                                                                                                                                                       |
| `content/ES/TeamViewer/20261106-Controlar-remotamente-un-ordenador-sin-que-TeamViewer-pregunte-confirmación/Controlar-PC-con-TeamViewer.md`          | `content/EN/TeamViewer/20261106-Control-Linux-Remotely-from-Android-with-TeamViewer/Control-PC-with-TeamViewer.md`                   | done   | Batch 3. TeamViewer UI labels translated to their English names. ES contains a suspicious link (`Activate your Remote Worker(s)` pointing to `images.openai.com/static-rsc-4/...`); left unchanged and noted.                                                                                                                                      |
| `content/ES/Inteligencia-Artificial/NVIDIA/20261105-instalar-ngc/ngc.md`                                                                             | `content/EN/Artificial-Intelligence/NVIDIA/20261105-install-ngc/ngc.md`                                                              | done   | Batch 3. Commands, outputs, and paths kept unchanged, including `~/Descargas/NVIDIA` and the example `/home/usuario/.ngc/config`; code block comments translated.                                                                                                                                                                                  |
| `content/ES/Inteligencia-Artificial/Hermes/20261105-hermes-cli-tutorial-de-uso/hermes-cli-tuto.md`                                                   | `content/EN/Artificial-Intelligence/Hermes/20261105-hermes-cli-usage-tutorial/hermes-cli-tuto.md`                                    | done   | Batch 3. ES says "la lista que muestra no está desactualizada" while the next clause implies it is outdated; translated literally and left as-is.                                                                                                                                                                                                  |
| `content/ES/git/20261102-Medir-codigo-creado-por-Agentes-IA-herrmientas-terminal/git-tools-IA-medir.md`                                              | `content/EN/git/20261102-Measure-Code-Created-by-AI-Agents-Terminal-Tools/git-tools-AI-measure.md`                                   | done   | Batch 3. The `awk` command keeps its Spanish `printf` labels unchanged. The ES title typo "Aauditar" was not corrected; the EN title uses "Audit".                                                                                                                                                                                                 |
| `content/ES/Inteligencia-Artificial/CodeBuddy/20261026-codebuddy-cli-como-instalar-en-linux/codebuddy-cli-linux.md`                                  | `content/EN/Artificial-Intelligence/CodeBuddy/20261026-codebuddy-cli-how-to-install-on-linux/codebuddy-cli-linux.md`                 | done   | Batch 3. Commands, flags, mode names, paths, and error messages kept unchanged. No issues found.                                                                                                                                                                                                                                                   |
| `content/ES/Inteligencia-Artificial/Qoder/20261024-Qoder-CLI-YOLO-mode/Qoder-CLI-yolo-mode.md`                                                       | `content/EN/Artificial-Intelligence/Qoder/20261024-Qoder-CLI-YOLO-Mode/Qoder-CLI-yolo-mode.md`                                       | done   | Batch 4. Commands and paths kept unchanged, including `/ruta/a/tu/repositorio`. No issues found.                                                                                                                                                                                                                                                   |
| `content/ES/PeaZip/20261020-PeaZip-como-instalar-en-Debian_Ubuntu/PeaZip-Debian_Ubuntu.md`                                                           | `content/EN/PeaZip/20261020-PeaZip-How-to-Install-on-Debian_Ubuntu/PeaZip-Debian_Ubuntu.md`                                          | done   | Batch 4. URLs and package names kept unchanged. No issues found.                                                                                                                                                                                                                                                                                   |
| `content/ES/git/20261009-Como-crear-y-cambiar-de-rama-en-git/Crear-cambiar-rama.md`                                                                  | `content/EN/git/20261009-How-to-Create-and-Switch-Branches-in-Git/Create-Switch-Branch.md`                                           | done   | Batch 4. Commands, branch names, URLs, and Git output kept unchanged (including the Spanish-locale `Actualizando` line); table placeholders such as `nombre-de-rama` kept unchanged.                                                                                                                                                               |
| `content/ES/Warp/20261008-Instalar-Warp-en-Linux/Warp-Linux.md`                                                                                      | `content/EN/Warp/20261008-Install-Warp-on-Linux/Warp-Linux.md`                                                                       | done   | Batch 4. Commands and the `nombre-del-archivo.deb` placeholder kept unchanged. No issues found.                                                                                                                                                                                                                                                    |
| `content/ES/Inteligencia-Artificial/Google/20261006-API-gratis-de-Google/API-Google.md`                                                              | `content/EN/Artificial-Intelligence/Google/20261006-Free-Google-API/API-Google.md`                                                   | done   | Batch 4. Quoted Google UI/error messages were translated from the Spanish text; the original wording may differ. Example project name and diagram labels were translated; URLs kept unchanged.                                                                                                                                                     |
| `content/ES/git/20261004-git-filter-repo-para-eliminar-commits/git-filter-repo.md`                                                                   | `content/EN/git/20261004-git-filter-repo-to-remove-commits/git-filter-repo.md`                                                       | done   | Batch 5. Commands, paths, and example outputs kept unchanged; the hook's `echo "Archivo muy grande: {}"` message was kept as code. ES typo "Renombrer" translated as "Rename".                                                                                                                                                                     |
| `content/ES/Inteligencia-Artificial/opencode/20260927-OpenCode-en-Android_Termux_con-FreeLLMAPI-App/opencode-android-freellmapi.md`                  | `content/EN/Artificial-Intelligence/opencode/20260927-OpenCode-on-Android_Termux_with-FreeLLMAPI-App/opencode-android-freellmapi.md` | done   | Batch 5. Commands, JSON, and paths kept unchanged, including `~/mi-proyecto` and the `IP_DEL_TELEFONO` placeholder. Text diagrams, prompts, and headings translated.                                                                                                                                                                               |
| `content/ES/Inteligencia-Artificial/Skill/20260927-Que-es-Skill/Skill-analogia-de-cocina.md`                                                         | `content/EN/Artificial-Intelligence/Skill/20260927-What-is-a-Skill/Skill-kitchen-analogy.md`                                         | done   | Batch 5. No issues found.                                                                                                                                                                                                                                                                                                                          |
| `content/ES/USB/20260925-Tu-pendrive-USB-3.0-funciona-a-velocidad-SuperSpeed-en-Linux/USB3-a-SS.md`                                                  | `content/EN/USB/20260925-Does-Your-USB-3.0-Flash-Drive-Run-at-SuperSpeed-on-Linux/USB3-a-SS.md`                                      | done   | Batch 5. Commands, device paths, and outputs kept unchanged. No issues found.                                                                                                                                                                                                                                                                      |
| `content/ES/Google Chrome/20260924-Como-instalar-una-pagina-web-como-App/web-a-app.md`                                                               | `content/EN/Google-Chrome/20260924-How-to-Install-a-Web-Page-as-an-App-on-Linux/web-a-app.md`                                        | done   | Batch 5. Chrome menu labels translated to their English names ("Cast, save, and share", "Install page as app"); text diagram labels translated; URLs kept unchanged. ES typo "Rererencias" translated as "References".                                                                                                                             |
| `content/ES/PDF/20260916-Convertir-.md-a-.PDF-con-Weasyprint/resources/prueba-cajas-codigo.md`                                                       | —                                                                                                                                    | draft  | Skipped (`draft: true`).                                                                                                                                                                                                                                                                                                                           |

## Batch notes

- Batch 1 (2026-12-23): translated the 5 newest pending entries. Remaining pending entries: 123 (excluding 1 draft and 7 translated entries).
- Batch 2 (2026-12-23): translated the next 5 newest pending entries. Remaining pending entries: 118 (excluding 1 draft and 12 translated entries).
- Batch 3 (2026-12-23): translated the next 5 newest pending entries. Remaining pending entries: 113 (excluding 1 draft and 17 translated entries).
- Batch 4 (2026-12-23): translated the next 5 newest pending entries. Remaining pending entries: 108 (excluding 1 draft and 22 translated entries).
- Batch 5 (2026-12-23): translated the next 5 newest pending entries. Remaining pending entries: 103 (excluding 1 draft and 27 translated entries).
- Spanish screenshots were copied unchanged into the EN folders (they still show Spanish interface text); they were not edited.
- No `content/ES/` file was changed except to add `alternate`, except for the explicit corrections of 2026-12-23 in the Vectorcraft and KWallet entries listed above.
