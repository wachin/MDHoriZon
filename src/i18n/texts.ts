import type { Language } from './language'

/**
 * The interface's words, in one place: one dictionary, English and Spanish keys side by side, and no
 * dependency. `{name}` placeholders are filled by `text()`.
 */
const en = {
  skipToContent: 'Skip to content',
  articlesTitle: 'Articles',
  indexCount: '{count} articles · newest first',
  recentlyRead: 'Recently read:',
  bookmarks: 'Bookmarks:',
  tagsTitle: 'Tags',
  yourReading: 'Your reading',
  adAndTags: 'Ad and tags',
  showMore: 'See more…',
  showLess: 'See less',
  readMore: 'Read more…',
  comments: 'Comments',
  byAuthor: 'By',
  socialLabel: 'Social networks and contact',
  email: 'Email',
  website: 'Website',
  footerCopyright: '© 2027 Washington Indacochea Delgado · GPL-3.0',
  privacyLink: 'Privacy and cookies',
  privacyDescription:
    'What MDHoriZon stores in your browser and which third-party services, such as Disqus, Google AdSense and GitHub Pages, may process data.',
  noticeLabel: 'Cookie consent',
  noticeText:
    'This site keeps in your browser only what it needs to work (your theme, your reading progress and offline content). With your permission it also loads third-party services that may set cookies and process data: Google AdSense advertising and Disqus comments. You can accept all, reject all or choose what you allow.',
  noticeMore: 'More information',
  noticeAcceptAll: 'Accept all',
  noticeRejectAll: 'Reject all',
  noticeConfigure: 'Configure',
  consentSettingsTitle: 'Cookie settings',
  consentSettingsIntro:
    'Choose which third-party services you allow. Necessary storage is always active because the site cannot work without it.',
  consentNecessaryTitle: 'Necessary storage (always active)',
  consentNecessaryText:
    'Theme, reading progress, offline content and this decision.',
  consentAdsTitle: 'Advertising — Google AdSense',
  consentAdsText: 'May set cookies to show and measure ads.',
  consentCommentsTitle: 'Comments — Disqus',
  consentCommentsText:
    'May set cookies and share data with its advertising partners.',
  noticeSave: 'Save preferences',
  noticeBack: 'Back',
  noticeCancel: 'Cancel',
  consentServices: 'Services',
  cookieSettings: 'Cookie settings',
  commentsConsent:
    'Comments use Disqus, a third-party service that may set cookies. They only load if you allow them.',
  commentsEnable: 'Load comments',
  remainingLeft: '({count} left)',
  searchTitle: 'Search',
  searchPlaceholder: 'Search on PFSLE…',
  searchLabel: 'Search on PFSLE',
  searchButton: 'Search',
  searchLibraryLabel: 'Search the library',
  resultsOne: '{count} article matches “{query}”.',
  resultsMany: '{count} articles match “{query}”.',
  showMoreLines: 'Show more ({count})',
  showFewerLines: 'Show less',
  tagResultsOne: '{count} article with the tag “{tag}”.',
  tagResultsMany: '{count} articles with the tag “{tag}”.',
  noResults: 'No articles match “{query}”.',
  tryFewerWords: 'Try fewer or different words; every word has to appear.',
  howToSearch: 'How to search',
  hintEveryWord: 'android studio — every word must appear',
  hintExact:
    '"jack" — only the exact word: jack, not qjackctl; "JACK" is the same as "jack".',
  hintTag: 'tag:linux — only articles with that tag',
  hintTagWords: 'tag:debian gimp — both together',
  hintNote:
    'Accents and case are ignored. Title, tags, description and body are searched. Each result lists every searched word (word (n) tag (n)) and shows up to four matching lines; “Show more” reveals the rest.',
  seeAllResults: 'See all results →',
  openSearchPage: 'Open the search page',
  relatedArticles: 'Related articles',
  latestArticles: 'Latest articles',
  previousArticle: '← Previous',
  nextArticle: 'Next →',
  articleNavigation: 'Article navigation',
  notFoundTitle: 'Page not found',
  notFoundText: 'There is no article at this address.',
  backToIndex: 'Back to the index',
  offlineNotice: 'Offline — showing the saved copy',
  switchToDark: 'Switch to dark theme',
  switchToLight: 'Switch to light theme',
  copyCodeLabel: 'Copy {language} code',
  copyCodePlain: 'Copy code',
  copied: 'Copied',
  copyManually: 'Copy manually',
  copy: 'Copy',
  codeCopied: 'Code copied to the clipboard',
  clipboardUnavailable:
    'The clipboard is unavailable: the code is selected, copy it with the keyboard',
  tableRegion: 'Table, scrollable horizontally',
  contents: 'Contents',
  tableOfContents: 'Table of contents',
  headings: 'Headings',
  linkToSection: 'Link to this section',
  playVideo: 'Play video: {name}',
  languageLabel: 'Language',
  diagramUnavailable:
    'This diagram could not be rendered, so its source is shown instead.',
  homeTitle: 'MDHoriZon — Linux, free software and AI tutorials',
  homeDescription:
    'A Markdown reading library: tutorials on Linux software and AI, read the same way on the web and in WebView.',
  searchPageTitle: 'Search',
  notFoundPageTitle: 'Page not found',
  notFoundDescription: 'The page you asked for does not exist.',
} as const

export type TextKey = keyof typeof en

const es: Record<TextKey, string> = {
  skipToContent: 'Saltar al contenido',
  articlesTitle: 'Artículos',
  indexCount: '{count} artículos · más recientes primero',
  recentlyRead: 'Leídos recientemente:',
  bookmarks: 'Marcadores:',
  tagsTitle: 'Etiquetas',
  yourReading: 'Tu lectura',
  adAndTags: 'Anuncio y etiquetas',
  showMore: 'Ver más…',
  showLess: 'Ver menos',
  readMore: 'Leer más…',
  comments: 'Comentarios',
  byAuthor: 'Por',
  socialLabel: 'Redes sociales y contacto',
  email: 'Correo electrónico',
  website: 'Sitio web',
  footerCopyright: '© 2027 Washington Indacochea Delgado · GPL-3.0',
  privacyLink: 'Privacidad y cookies',
  privacyDescription:
    'Qué guarda MDHoriZon en tu navegador y qué servicios de terceros, como Disqus, Google AdSense y GitHub Pages, pueden tratar datos.',
  noticeLabel: 'Consentimiento de cookies',
  noticeText:
    'Esta web solo guarda en tu navegador lo necesario para funcionar (tu tema, tu progreso de lectura y el contenido sin conexión). Con tu permiso carga también servicios de terceros que pueden instalar cookies y tratar datos: publicidad de Google AdSense y comentarios de Disqus. Puedes aceptar todo, rechazar todo o elegir qué permites.',
  noticeMore: 'Más información',
  noticeAcceptAll: 'Aceptar todo',
  noticeRejectAll: 'Rechazar todo',
  noticeConfigure: 'Configurar',
  consentSettingsTitle: 'Configurar cookies',
  consentSettingsIntro:
    'Elige qué servicios de terceros permites. El almacenamiento necesario está siempre activo porque la web no funciona sin él.',
  consentNecessaryTitle: 'Almacenamiento necesario (siempre activo)',
  consentNecessaryText:
    'Tema, progreso de lectura, contenido sin conexión y esta decisión.',
  consentAdsTitle: 'Publicidad — Google AdSense',
  consentAdsText: 'Puede instalar cookies para mostrar y medir anuncios.',
  consentCommentsTitle: 'Comentarios — Disqus',
  consentCommentsText:
    'Puede instalar cookies y compartir datos con sus socios publicitarios.',
  noticeSave: 'Guardar preferencias',
  noticeBack: 'Volver',
  noticeCancel: 'Cancelar',
  consentServices: 'Servicios',
  cookieSettings: 'Configurar cookies',
  commentsConsent:
    'Los comentarios usan Disqus, un servicio de terceros que puede instalar cookies. Solo se cargan si lo permites.',
  commentsEnable: 'Cargar comentarios',
  remainingLeft: '(quedan {count})',
  searchTitle: 'Buscar',
  searchPlaceholder: 'Buscar en PFSLE…',
  searchLabel: 'Buscar en PFSLE',
  searchButton: 'Buscar',
  searchLibraryLabel: 'Buscar en la biblioteca',
  resultsOne: '{count} artículo coincide con «{query}».',
  resultsMany: '{count} artículos coinciden con «{query}».',
  showMoreLines: 'Mostrar más ({count})',
  showFewerLines: 'Mostrar menos',
  tagResultsOne: '{count} artículo con la etiqueta «{tag}».',
  tagResultsMany: '{count} artículos con la etiqueta «{tag}».',
  noResults: 'Ningún artículo coincide con «{query}».',
  tryFewerWords: 'Prueba con menos palabras o distintas; deben aparecer todas.',
  howToSearch: 'Cómo buscar',
  hintEveryWord: 'android studio — deben aparecer todas las palabras',
  hintExact:
    '"jack" — solo la palabra exacta: jack, no qjackctl; "JACK" es lo mismo que "jack".',
  hintTag: 'tag:linux — solo artículos con esa etiqueta',
  hintTagWords: 'tag:debian gimp — las dos cosas a la vez',
  hintNote:
    'Se ignoran las mayúsculas y las tildes. Se busca en el título, las etiquetas, la descripción y el cuerpo. Cada resultado lista cada palabra buscada (palabra (n) tag (n)) y muestra hasta cuatro líneas con las palabras; «Mostrar más» despliega el resto.',
  seeAllResults: 'Ver todos los resultados →',
  openSearchPage: 'Abrir la página de búsqueda',
  relatedArticles: 'Artículos relacionados',
  latestArticles: 'Artículos recientes',
  previousArticle: '← Anterior',
  nextArticle: 'Siguiente →',
  articleNavigation: 'Navegación entre artículos',
  notFoundTitle: 'Página no encontrada',
  notFoundText: 'No hay ningún artículo en esta dirección.',
  backToIndex: 'Volver al índice',
  offlineNotice: 'Sin conexión — mostrando la copia guardada',
  switchToDark: 'Cambiar a tema oscuro',
  switchToLight: 'Cambiar a tema claro',
  copyCodeLabel: 'Copiar código {language}',
  copyCodePlain: 'Copiar código',
  copied: 'Copiado',
  copyManually: 'Copiar manualmente',
  copy: 'Copiar',
  codeCopied: 'Código copiado al portapapeles',
  clipboardUnavailable:
    'El portapapeles no está disponible: el código está seleccionado; cópialo con el teclado',
  tableRegion: 'Tabla, desplazable horizontalmente',
  contents: 'Contenido',
  tableOfContents: 'Tabla de contenido',
  headings: 'Encabezados',
  linkToSection: 'Enlace a esta sección',
  playVideo: 'Reproducir vídeo: {name}',
  languageLabel: 'Idioma',
  diagramUnavailable:
    'No se pudo representar este diagrama; en su lugar se muestra el código.',
  homeTitle: 'MDHoriZon — Tutoriales de Linux, software libre e IA',
  homeDescription:
    'Una biblioteca de lectura en Markdown: tutoriales sobre software de Linux e inteligencia artificial, con la misma lectura en la web y en WebView.',
  searchPageTitle: 'Buscar',
  notFoundPageTitle: 'Página no encontrada',
  notFoundDescription: 'La página que pediste no existe.',
}

export const TEXTS: Record<Language, Record<TextKey, string>> = { en, es }

export function text(
  language: Language,
  key: TextKey,
  vars?: Record<string, string | number>,
): string {
  const template = TEXTS[language][key]

  if (vars === undefined) return template

  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    vars[name] === undefined ? '' : String(vars[name]),
  )
}
