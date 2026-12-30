// EssayDot content translator: Traditional Chinese is the source text; content-i18n.js holds [en, ja, ko] for every
// sample, rubric label, toast and static page string that is not already in I18N. User-written text is never changed.
import { CONTENT } from './content-i18n.js?v=9.12';
import { I18N } from './i18n.js?v=9.12';

const SLOT = { en: 0, ja: 1, ko: 2 };
const HAN = /\p{Script=Han}/u;
const JOINERS = /( — | · |・| \(|\)|“|”|📂 |🧑 |🟢 |🟡 |🔴 |👀 |📌 )/u;
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let currentLang = 'zh-TW';
const exact = { en: new Map(), ja: new Map(), ko: new Map() };
const templates = [];

// Reuse the existing UI dictionary for static page text that repeats it.
(function indexUi(zhNode, nodes) {
  Object.keys(zhNode).forEach((k) => {
    const v = zhNode[k];
    if (typeof v === 'string') {
      Object.keys(SLOT).forEach((lang) => {
        if (HAN.test(v) && typeof nodes[lang]?.[k] === 'string') exact[lang].set(v.trim(), nodes[lang][k].trim());
      });
    } else if (v && typeof v === 'object') {
      indexUi(v, { en: nodes.en?.[k], ja: nodes.ja?.[k], ko: nodes.ko?.[k] });
    }
  });
})(I18N['zh-TW'], I18N);

Object.entries(CONTENT).forEach(([zh, row]) => {
  if (/\{\d+\}/.test(zh)) {
    const order = [];
    const source = zh
      .split(/(\{\d+\})/)
      .map((part) => {
        const slot = part.match(/^\{(\d+)\}$/);
        if (!slot) return escapeRe(part);
        order.push(slot[1]);
        return '([\\s\\S]*?)';
      })
      .join('');
    const literalLength = zh.replace(/\{\d+\}/g, '').length;
    templates.push({ re: new RegExp(`^${source}$`, 'u'), order, row, literalLength });
  } else {
    Object.keys(SLOT).forEach((lang) => exact[lang].set(zh, row[SLOT[lang]]));
  }
});
templates.sort((a, b) => b.literalLength - a.literalLength);

export function setTranslateLang(lang) {
  currentLang = lang;
}

export function tr(input, lang = currentLang, depth = 0) {
  if (typeof input !== 'string' || !(lang in SLOT) || !HAN.test(input)) return input;
  const core = input.trim();
  const dict = exact[lang];
  const wrap = (out) => input.slice(0, input.indexOf(core)) + out + input.slice(input.indexOf(core) + core.length);
  const hit = dict.get(core) ?? dict.get(core.replace(/\s+/g, ' '));
  if (hit !== undefined) return wrap(hit);
  if (depth < 4) {
    for (const t of templates) {
      const m = core.match(t.re);
      if (!m) continue;
      const args = {};
      t.order.forEach((n, i) => {
        args[n] = tr(m[i + 1], lang, depth + 1);
      });
      return wrap(t.row[SLOT[lang]].replace(/\{(\d+)\}/g, (_, n) => args[n] ?? ''));
    }
  }
  const pieces = core.split(JOINERS);
  if (pieces.length === 1) return input;
  return wrap(pieces.map((p) => (p.length > 2 && dict.has(p.trim()) ? dict.get(p.trim()) : p)).join(''));
}

// Deep copy with every known string translated (built-in samples only).
export function trDeep(value, lang = currentLang) {
  if (typeof value === 'string') return tr(value, lang);
  if (Array.isArray(value)) return value.map((v) => trDeep(v, lang));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, trDeep(v, lang)]));
  }
  return value;
}

// Older versions stored the IELTS and TOEFL samples in English; map those strings back to the Chinese source text.
const fromEnglish = new Map(Object.entries(CONTENT).map(([zh, row]) => [row[SLOT.en], zh]));
if (fromEnglish.has('Academic Tone')) fromEnglish.set('Academic tone', fromEnglish.get('Academic Tone'));
export function toSource(value) {
  if (typeof value === 'string') return fromEnglish.get(value) ?? value;
  if (Array.isArray(value)) return value.map(toSource);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, toSource(v)]));
  return value;
}

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt', 'label'];
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA']);
const textSeen = new WeakMap();
const attrSeen = new WeakMap();

function translateText(node) {
  const parent = node.parentElement;
  if (!parent || SKIP.has(parent.tagName) || parent.closest('[data-no-translate]')) return;
  const seen = textSeen.get(node);
  const src = seen && seen.out === node.data ? seen.src : node.data;
  const out = tr(src);
  textSeen.set(node, { src, out });
  if (node.data !== out) node.data = out;
}

function translateAttrs(el) {
  let seen = attrSeen.get(el);
  ATTRS.forEach((name) => {
    if (!el.hasAttribute(name)) return;
    const now = el.getAttribute(name);
    const src = seen?.[name]?.out === now ? seen[name].src : now;
    const out = tr(src);
    if (!seen) attrSeen.set(el, (seen = {}));
    seen[name] = { src, out };
    if (now !== out) el.setAttribute(name, out);
  });
}

export function translateTree(root) {
  if (root.nodeType === 3) return translateText(root);
  if (root.nodeType !== 1) return;
  translateAttrs(root);
  const walker = (root.ownerDocument || document).createTreeWalker(root, 5);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (n.nodeType === 3) translateText(n);
    else translateAttrs(n);
  }
}

export function trHtml(html) {
  if (!(currentLang in SLOT)) return html;
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.documentElement.lang = currentLang;
  translateTree(doc.documentElement);
  return `<!DOCTYPE html>${doc.documentElement.outerHTML}`;
}

export function watchTranslations() {
  new MutationObserver((records) => {
    records.forEach((r) => {
      if (r.type === 'characterData') translateText(r.target);
      else if (r.type === 'attributes') translateAttrs(r.target);
      else r.addedNodes.forEach(translateTree);
    });
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
