# Privacy and cookies

MDHoriZon is an open-source (GPL-3.0) site of Free Software guides and manuals. This page explains what is stored in your browser, which third-party services take part when you use the site, and how you choose.

## Your choice

On your first visit — and again after six months or when this policy changes — a panel asks you to **Accept all**, **Reject all** or **Configure** your preferences. You can reopen it at any time with **Cookie settings** in the footer of every page.

- **Necessary storage** (the site's own, listed below) is always active: without it the site cannot remember your theme, your reading progress or the pages you keep for offline reading.
- **Advertising (Google AdSense)** and **Comments (Disqus)** are third-party services that may set cookies and process data. They are loaded **only** if you allow them: nothing from Google or Disqus is requested before you choose.
- **Reject all** is as easy as **Accept all**, and you can allow one service without the other.
- You can change or withdraw your choice at any time. When you withdraw a service the page reloads so its scripts stop loading. Cookies that a third party already installed are not ours and this site cannot delete them: remove them in your browser or let them expire (see the links below).
- Your decision is stored in your browser (`mdhorizon:consent`) with its date and the version of this policy. We keep no copy on a server. It is trusted for six months, then you are asked again.
- If you reject, the site works normally: there are no ads, and the comments section shows a **Load comments** button in case you later allow them. GitHub Pages and the site's own storage are not affected by this choice.

## Cookies and storage: the full list

### Own storage (necessary, always active)

MDHoriZon sets **no cookies of its own**: no analytics, advertising or language cookies. The language is decided by the address (`…/es/` or `…/en/`). It uses these browser-storage entries:

| Name                  | Where                          | Purpose                                                                | Duration                                |
| --------------------- | ------------------------------ | ---------------------------------------------------------------------- | --------------------------------------- |
| `mdhorizon:theme`     | localStorage                   | remembers whether you chose the light or the dark theme                | until you clear it                      |
| `mdhorizon:reading`   | localStorage                   | recently read articles, reading position and bookmarks                 | until you clear it                      |
| `mdhorizon:consent`   | localStorage                   | your cookie choices (ads/comments), this policy's version and the date | six months, then you are asked again    |
| `mdhorizon-shell-*`   | Cache Storage (service worker) | application shell, pages, images and styles, so the site works offline | until the browser replaces or clears it |
| `mdhorizon-runtime-*` | Cache Storage (service worker) | pages and assets you visit, for offline reading                        | until the browser replaces or clears it |

### Advertising — Google AdSense (only if you allow advertising)

When you allow advertising, the site loads Google's AdSense script; Google may then install these cookies and storage entries. The names, domains and durations are what the site observed in the live site on 29 December 2026:

| Name                | Domain             | Purpose                                                 | Duration           |
| ------------------- | ------------------ | ------------------------------------------------------- | ------------------ |
| `FCCDCF`            | `wachin.github.io` | Google's consent/measurement signal for its advertising | up to 390 days     |
| `FCNEC`             | `wachin.github.io` | Google's consent/measurement signal for its advertising | up to 365 days     |
| `test_cookie`       | `.doubleclick.net` | checks whether the browser accepts cookies              | up to 15 minutes   |
| `IDE`               | `.doubleclick.net` | advertising personalisation and measurement             | up to 400 days     |
| `google_ama_config` | localStorage       | AdSense configuration                                   | until you clear it |

Google may set other cookies according to your region and settings; see [Google's Privacy Policy](https://policies.google.com/privacy), [How Google uses cookies](https://policies.google.com/technologies/cookies) and [Ad Settings](https://adssettings.google.com) (you can turn off personalised advertising there). In the EEA and the UK, Google can show you its own consent message (Funding Choices) for its advertising partners; the site's panel is the first gate and Google's message is additional.

### Comments — Disqus and its advertising partners (only if you allow comments)

When you allow comments, articles load Disqus. Disqus sets its own cookies and those of its advertising and measurement partners. The site observed these on 29 December 2026:

| Provider (domain)                            | Cookies or storage                                                          | Purpose                                   | Duration            |
| -------------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------- | ------------------- |
| Disqus (`disqus.com`, `wachin.github.io`)    | `dsq__u`, `dsq__s`, `__jid`, `disqus_unique`                                | comments, login session and preferences   | session to 365 days |
| LiveIntent (`liadm.com`, `wachin.github.io`) | `_li_dcdm_c`, `_lc2_fpi`, `_lc2_fpi_js`, `lidid`, `_li_duid` (localStorage) | advertising measurement and identity sync | session to 400 days |
| Pippio (`pippio.com`)                        | `did`, `didts`, `nnls`, `pxrc`                                              | advertising measurement and identity sync | 60 to 365 days      |
| OpenX (`openx.net`)                          | `i`                                                                         | advertising                               | up to 365 days      |
| Rezync (`rezync.com`, `live.rezync.com`)     | `zync-uuid`, `sd-session-id`                                                | advertising identity sync                 | up to 390 days      |
| Rocket Fuel (`rfihub.com`)                   | `eud`, `euds`, `rud`, `ruds`                                                | advertising targeting and measurement     | session to 390 days |
| `rlcdn.com`                                  | `pxrc`, `rlas3`                                                             | advertising targeting and measurement     | 60 to 365 days      |
| TapAd (`tapad.com`)                          | `TapAd_3WAY_SYNCS`, `TapAd_DID`, `TapAd_TS`                                 | cross-device advertising                  | up to 60 days       |
| Narrative (`narrative.io`)                   | `io.narrative.guid.v2`                                                      | advertising data                          | up to 400 days      |

Disqus and its partners may set other cookies depending on your country and configuration, and they change over time; the table is a snapshot of what was observed. These cookies are not set by MDHoriZon. See [Disqus's Privacy Policy](https://disqus.com/privacy-policy/) and [Disqus's cookie information](https://help.disqus.com/en/articles/1717103-disqus-privacy-policy) for details and opt-out options.

### YouTube (only if you press play)

Videos are shown as a thumbnail with a play button; the player is only loaded when you press play, from `youtube-nocookie.com`. At that moment YouTube and Google may set cookies (for example `VISITOR_INFO1_LIVE`, `YSC`, `PREF` or `GPS`) and process data; their duration follows [Google's cookie policy](https://policies.google.com/technologies/cookies). Playing a video is your choice.

### Hosting and links to other sites

- **GitHub Pages** hosts the site; GitHub receives your IP address and technical request data to serve the pages and protect the service. GitHub Pages sets no cookies for this site.
- **External links** (X, Facebook, Instagram, YouTube, GitHub, email) are only contacted when you click them; their own policies then apply.

## What we do not do

We use no analytics tools of our own, no own advertising, no own tracking across sites, and we do not sell data. We do not build profiles of you. The third-party services named above may measure their own ads or comments once you allow them.

## Legal bases

- **Own necessary storage** and the consent record: strictly necessary to provide the service you ask for (ePrivacy Directive, art. 5(3)(b); GDPR art. 6(1)(b) and (f) as applicable).
- **Advertising, comments and YouTube playback**: your consent (ePrivacy Directive, art. 5(3); GDPR art. 6(1)(a)). You can withdraw it at any time; withdrawing does not affect processing that happened before.
- **Hosting and security** (GitHub Pages): legitimate interest in serving and protecting the site (GDPR art. 6(1)(f)).

## How to withdraw or delete

- Use **Cookie settings** in the footer: untick the service and save; the page reloads and stops loading it.
- Clear this site's data in your browser settings (cookies, local storage, cache). That also removes the third-party cookies stored on this site's domain and the `mdhorizon:*` entries.
- For advertising and comments, use the links above ([Google Ad Settings](https://adssettings.google.com), [Disqus privacy](https://disqus.com/privacy-policy/)) to manage those providers' data.
- For cookies on their own domains (for example `.doubleclick.net` or `.disqus.com`), use your browser's cookie controls or the providers' tools; this site cannot read or delete them.

## Your rights

You can ask for access to, rectification of, erasure of, restriction of, objection to or portability of your data, and withdraw your consent at any time, by writing to [linuxfrontier@proton.me](mailto:linuxfrontier@proton.me). You can also complain to the data-protection authority of your country. Withdrawing consent does not affect processing that happened before; some data (for example the site's own storage or cookies already installed by third parties) is only in your browser and can be deleted there.

## Contact

Data controller and contact: Washington Indacochea Delgado — [linuxfrontier@proton.me](mailto:linuxfrontier@proton.me). The source code is on [GitHub](https://github.com/wachin/MDHoriZon), under the GPL-3.0 licence.

_Last updated: 29 December 2026._
