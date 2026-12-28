'use strict';

// What the founders can see about visits rests on a few lines of browser script that fail
// silently: nothing on the page changes if analytics stops sending, or starts counting our
// own visits (#250). These run the real scripts against a minimal stand-in for the browser.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '../..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function fakeLink(href, base) {
  return {
    attr: href,
    getAttribute() { return this.attr; },
    setAttribute(_, value) { this.attr = value; },
    get href() { return new URL(this.attr, base).href; },
  };
}

function browser({ url = 'https://accelerator-x.ai/', referrer = '', flag = null, storageThrows = false, links = [] } = {}) {
  const location = new URL(url);
  const listeners = {};
  const timers = [];
  const loaded = [];
  const anchors = links.map((href) => fakeLink(href, url));
  const window = {
    URL,
    URLSearchParams,
    location,
    console: { error() {}, warn() {} },
    localStorage: {
      getItem: (key) => {
        if (storageThrows) throw new Error('blocked');
        return key === 'ax_internal' ? flag : null;
      },
    },
    addEventListener: (name, fn) => { (listeners[name] ||= []).push(fn); },
    setTimeout: (fn, ms) => timers.push({ fn, ms }),
    document: {
      referrer,
      createElement: () => ({}),
      getElementsByTagName: () => [{ parentNode: { insertBefore: (script) => loaded.push(script.src) } }],
      getElementById: () => null,
      addEventListener() {},
      querySelectorAll: (selector) => (selector === 'a[href]' ? anchors : []),
    },
  };
  window.window = window;
  vm.createContext(window);
  return {
    window,
    anchors,
    loaded,
    timers,
    run: (rel) => vm.runInContext(read(rel), window, { filename: rel }),
    fire: (name) => (listeners[name] || []).forEach((fn) => fn()),
  };
}

function visit(options) {
  const page = browser(options);
  page.run('assets/js/analytics.js');
  page.fire('load');
  page.timers.forEach(({ fn }) => fn());
  return page;
}

test('analytics starts about two seconds after load on the live site', () => {
  const page = browser();
  page.run('assets/js/analytics.js');
  assert.equal(page.loaded.length, 0);
  page.fire('load');
  assert.deepEqual(page.timers.map((t) => t.ms), [2000]);
  page.timers[0].fn();
  assert.equal(page.loaded.length, 1);
  // The snippet holds init() arguments here until the real library arrives.
  const [, options] = page.window.posthog._i[0];
  assert.equal(options.cookieless_mode, 'always');
  assert.equal(options.persistence, 'memory');
  page.fire('scroll');
  assert.equal(page.loaded.length, 1, 'a later interaction must not start it twice');
});

test('analytics stays off for local builds, previews and our own browsers', () => {
  for (const url of ['http://localhost:3000/', 'http://127.0.0.1:8888/', 'https://deploy-preview-1--example.netlify.app/']) {
    assert.equal(visit({ url }).loaded.length, 0, url);
  }
  assert.equal(visit({ flag: '1' }).loaded.length, 0, 'ax_internal set');
  assert.equal(visit({ storageThrows: true }).loaded.length, 1, 'blocked storage is still a visitor');
});

test('campaign tags are carried to our own pages and nowhere else', () => {
  const { anchors } = visit({
    url: 'https://accelerator-x.ai/?utm_source=linkedin&utm_campaign=post',
    links: [
      '/contact/?about=proposals',
      '/what-we-do/leadership-cohort/#cohort-apply',
      '#main-content',
      '/#top',
      'https://quiz.accelerator-x.ai/?utm_source=ax_website',
      'mailto:info@accelerator-x.ai',
      '/assets/downloads/brochure.pdf',
    ],
  });
  assert.deepEqual(anchors.map((a) => a.attr), [
    '/contact/?about=proposals&utm_source=linkedin&utm_campaign=post',
    '/what-we-do/leadership-cohort/?utm_source=linkedin&utm_campaign=post#cohort-apply',
    '#main-content',
    '#top',
    'https://quiz.accelerator-x.ai/?utm_source=ax_website',
    'mailto:info@accelerator-x.ai',
    '/assets/downloads/brochure.pdf',
  ]);
});

test('an untagged visit leaves links alone', () => {
  const { anchors } = visit({ url: 'https://accelerator-x.ai/?about=x', links: ['/contact/'] });
  assert.equal(anchors[0].attr, '/contact/');
});

// Submits the contact form once and returns what was sent and what was tracked.
async function submitContactForm(respond) {
  const page = browser({
    url: 'https://accelerator-x.ai/contact/?utm_source=linkedin',
    referrer: `https://www.linkedin.com/${'x'.repeat(500)}`,
  });
  const events = [];
  const handlers = {};
  const form = {
    dataset: { source: 'apply_form' },
    classList: { add() {}, remove() {}, toggle() {} },
    addEventListener: (name, fn) => { handlers[name] = fn; },
    checkValidity: () => true,
    querySelector: () => null,
  };
  const sent = [];
  page.window.document.querySelectorAll = (selector) => (selector.startsWith('[data-lead-form]') ? [form] : []);
  page.window.posthog = { capture: (event, props) => events.push({ event, ...props }) };
  page.window.FormData = class { get() { return null; } };
  page.window.fetch = (_, options) => {
    sent.push(JSON.parse(options.body));
    // The script's own TypeError, as a real fetch() would throw.
    return respond(page.window);
  };
  page.run('assets/js/forms.js');
  handlers.submit({ preventDefault() {} });
  await new Promise((resolve) => setImmediate(resolve));
  return { sent, events };
}

test('an enquiry carries its traffic source, and the send event carries the page', async () => {
  const { sent, events } = await submitContactForm(async () => ({ status: 200, json: async () => ({ success: true }) }));
  assert.equal(sent[0].traffic.page, '/contact/');
  assert.equal(sent[0].traffic.utm_source, 'linkedin');
  assert.equal(sent[0].traffic.referrer.length, 200);
  assert.deepEqual(events, [{ event: 'apply_form_submit', page: '/contact/', location: 'apply_form' }]);
});

test('a failed send records form_error with a fixed reason', async () => {
  const cases = [
    ['rate_limited', async () => ({ status: 429 })],
    ['server', async () => ({ status: 500, json: async () => ({ error: 'jane@example.com rejected' }) })],
    ['network', async (window) => vm.runInContext('Promise.reject(new TypeError("offline"))', window)],
  ];
  for (const [reason, respond] of cases) {
    const { events } = await submitContactForm(respond);
    assert.deepEqual(events, [{ event: 'form_error', page: '/contact/', form: 'contact', location: 'apply_form', reason }]);
  }
});

// The cohort form takes its traffic source from forms.js, with a thinner fallback that would
// hide a break, so run the two together in the order the page loads them.
async function submitCohortForm(respond) {
  const page = browser({ url: 'https://accelerator-x.ai/what-we-do/leadership-cohort/?utm_source=linkedin' });
  const events = [];
  const handlers = {};
  const node = () => ({ querySelector: () => null, focus() {} });
  const form = {
    ...node(),
    addEventListener: (name, fn) => { handlers[name] = fn; },
    querySelector: () => null,
    querySelectorAll: () => [],
    checkValidity: () => true,
  };
  const card = { querySelector: () => node() };
  const parts = {
    '[data-cohort-apply-home]': node(),
    '[data-cohort-apply-card]': card,
    '[data-cohort-apply-form]': form,
  };
  const sent = [];
  page.window.document.querySelector = (selector) => parts[selector] || null;
  page.window.posthog = { capture: (event, props) => events.push({ event, ...props }) };
  page.window.FormData = class { get() { return null; } };
  page.window.fetch = (_, options) => {
    sent.push(JSON.parse(options.body));
    return respond();
  };
  page.run('assets/js/forms.js');
  page.run('assets/js/cohort-apply.js');
  handlers.submit({ preventDefault() {} });
  await new Promise((resolve) => setImmediate(resolve));
  return { sent, events };
}

test('a cohort application still carries its traffic source, and a failure is recorded', async () => {
  const { sent, events } = await submitCohortForm(async () => ({ ok: false, json: async () => ({ error: 'no' }) }));
  assert.equal(sent[0].source.page, '/what-we-do/leadership-cohort/');
  assert.equal(sent[0].source.utm_source, 'linkedin');
  assert.deepEqual(events, [{ event: 'form_error', page: '/what-we-do/leadership-cohort/', form: 'cohort', reason: 'server' }]);

  const html = read('what-we-do/leadership-cohort/index.html');
  const forms = html.indexOf('/assets/js/forms.js');
  assert.ok(forms > -1 && forms < html.indexOf('/assets/js/cohort-apply.js'), 'forms.js must load first');
});

function builtHtml(dir = '') {
  const skip = new Set(['node_modules', '_templates', 'docs', 'designs', 'content', 'tests', '.claude']);
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((entry) => {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) return skip.has(entry.name) ? [] : builtHtml(rel);
    return entry.name.endsWith('.html') ? [rel] : [];
  });
}

test('every assessment link on a built page is named, tagged and keeps its referrer', () => {
  let seen = 0;
  for (const page of builtHtml()) {
    for (const [tag] of read(page).matchAll(/<a\s[^>]*href="https:\/\/quiz\.accelerator-x\.ai[^>]*>/g)) {
      seen += 1;
      assert.match(tag, /data-cta="quiz_(footer|band|article)"/, `${page}: ${tag}`);
      assert.match(tag, /\?utm_source=ax_website&amp;utm_medium=(footer|band|article)"/, `${page}: ${tag}`);
      assert.match(tag, /rel="noopener"/, `${page}: ${tag}`);
    }
  }
  assert.ok(seen > 20, `expected the footer and article links, found ${seen}`);
});
