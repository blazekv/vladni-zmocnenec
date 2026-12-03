import './style.css';

// mobilní menu
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');
toggle?.addEventListener('click', () => {
  const open = menu.classList.toggle('hidden') === false;
  toggle.setAttribute('aria-expanded', String(open));
});
menu?.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 767px)').matches) {
      menu.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    }
  }),
);

// odhalení role: karta se otočí a ukáže, kdo je Turek
document.querySelectorAll('[data-reveal]').forEach((card) => {
  card.addEventListener('click', () => {
    const shown = card.getAttribute('aria-pressed') === 'true';
    card.setAttribute('aria-pressed', String(!shown));
    card.querySelector('[data-front]').classList.toggle('hidden', !shown);
    card.querySelector('[data-back]').classList.toggle('hidden', shown);
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// ---------- seznam poslanců (sekce „Komu si můžu stěžovat?“) ----------
import data from './data/poslanci.json';

const KLUBY = { ANO2011: 'ANO', MS: 'Motoristé sobě', TOP09: 'TOP 09', 'Nezařaz': 'Nezařazení' };
const klub = (k) => KLUBY[k] || k;
const PAGE = 24;

const list = document.querySelector('[data-mp-list]');
const search = document.querySelector('[data-mp-search]');
const clubSel = document.querySelector('[data-mp-club]');
const more = document.querySelector('[data-mp-more]');
const count = document.querySelector('[data-mp-count]');
let shown = PAGE;

const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const clubs = [...new Set(data.poslanci.map((p) => p.klub))].sort((a, b) => klub(a).localeCompare(klub(b), 'cs'));
clubSel.insertAdjacentHTML('beforeend', clubs.map((k) => `<option value="${esc(k)}">${esc(klub(k))}</option>`).join(''));
document.querySelector('[data-mp-date]').textContent = new Date(data.stazeno).toLocaleDateString('cs-CZ');

function renderMps() {
  const q = fold(search.value.trim());
  const c = clubSel.value;
  const hits = data.poslanci.filter((p) => (!c || p.klub === c) && (!q || fold(`${p.jmeno} ${p.kraj}`).includes(q)));
  list.innerHTML = hits.slice(0, shown).map((p) => `
    <li class="rounded-lg bg-white/[.04] p-4 ring-1 ring-white/10">
      <div class="flex items-start justify-between gap-2">
        <a href="${esc(p.profil)}" rel="noopener" class="font-head text-lg uppercase leading-tight hover:text-koa">${esc(p.jmeno)}</a>
        <span class="shrink-0 rounded bg-white/10 px-2 py-0.5 text-[11px] uppercase tracking-wide">${esc(klub(p.klub))}</span>
      </div>
      <p class="mt-1 text-xs text-paper/60">${esc(/ý$/.test(p.kraj) ? p.kraj + " kraj" : p.kraj)}</p>
      ${p.email ? `<a href="mailto:${esc(p.email)}" class="mt-2 inline-block break-all text-sm text-koa underline-offset-2 hover:underline">${esc(p.email)}</a>` : ''}
    </li>`).join('') || '<li class="text-sm text-paper/70">Nikoho takového ve Sněmovně nemáme. Zatím.</li>';
  count.textContent = `${Math.min(shown, hits.length)} z ${hits.length} poslanců`;
  more.classList.toggle('hidden', shown >= hits.length);
}
search.addEventListener('input', () => { shown = PAGE; renderMps(); });
clubSel.addEventListener('change', () => { shown = PAGE; renderMps(); });
more.addEventListener('click', () => { shown += PAGE; renderMps(); });
renderMps();
