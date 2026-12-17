import { chunk, fill } from './chunks';
import { menu, site, type Lang } from './data';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function mediaLinks(lang: Lang, cls: string) {
  return menu.media
    .map((m: any) => {
      const it = m[lang];
      const ext = m.external ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${esc(it.url)}"${ext}${cls ? ` class="${cls}"` : ''}>${esc(it.label)}</a>`;
    })
    .join('<br>\n            ');
}

export function langChips(lang: Lang, switchHref: string) {
  return lang === 'es'
    ? `<span class="chip chip-box">ESP</span><a href="${switchHref}" hreflang="ca" lang="ca" class="chip link-soft">CAT</a>`
    : `<a href="${switchHref}" hreflang="es" lang="es" class="chip link-soft">ESP</a><span class="chip chip-box">CAT</span>`;
}

export function marksHtml(lang: Lang, switchHref: string, isHome = false) {
  const nav = menu.items
    .map((i: any) => `        <a href="${esc(i[lang].url)}" class="label link">${esc(i[lang].label.toUpperCase())}</a>`)
    .join('\n');
  const mobileNav = menu.items.map((i: any) => `<a href="${esc(i[lang].url)}">${esc(i[lang].label)}</a>`).join('\n        ');
  const contact = `<a href="mailto:${esc(site.contact.email)}" class="link-soft">${esc(site.contact.email)}</a><br>
            ${esc(site.contact.address_line_1)}<br>
            ${esc(site.contact.address_line_2)}`;
  return fill(chunk(`frame.${lang}.marks`), {
    HOME: isHome ? '#' : lang === 'es' ? 'index.html' : 'index-cat.html',
    NAV: nav,
    MOBILE_NAV: mobileNav,
    MEDIA: mediaLinks(lang, ''),
    CONTACT: contact,
    LANG: langChips(lang, switchHref),
  });
}

export function footerHtml(lang: Lang, switchHref: string, colorLogo = false) {
  const footerMenu = menu.items
    .map((i: any) => `<a href="${esc(i[lang].url)}" class="link-soft">${esc(i[lang].label)}</a>`)
    .join('<br>\n            ');
  const contact = `<a href="mailto:${esc(site.contact.email)}" class="link-soft">${esc(site.contact.email)}</a><br>
            ${esc(site.contact.address_line_1)}<br>
            ${esc(site.contact.address_line_2)}`;
  const html = fill(chunk(`frame.${lang}.footer`), {
    FOOTER_MENU: footerMenu,
    MEDIA: mediaLinks(lang, 'link-soft'),
    CONTACT: contact,
    LANG: langChips(lang, switchHref),
    BACK_TOP: lang === 'es' ? 'Requena Office ® — volver arriba' : 'Requena Office ® — tornar a dalt',
  });
  // Office (Dígame) page: every letter of the footer logo has its own colour
  return colorLogo ? html.replace(/<svg viewBox="0 0 1726\.1 229\.54".*?<\/svg>/s, () => chunk('digame.logo.svg')) : html;
}
