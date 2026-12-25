/* ============================================================
   Systems story: the scroll-driven picture on /what-we-build/
   ============================================================
   draw(t) is a pure function of t, where t is the story step (0 to 3) and any
   value between two steps is a frame of the transition. The browser moves t
   towards the step the visitor has scrolled to; the build uses the same function
   to write a still picture into each step (scripts/build-inner-pages.js), so the
   page reads in full when scripts are off or blocked.

   Ported from the "systems" promo film. One card is one system, with four parts:
   your information, your method, your judgement, lessons that make it stronger.
   The businesses drawn are illustrative and deliberately differ.
   ============================================================ */
(() => {
  // name, colour, systems in the first business, systems in the second, icon colour
  const FN = [
    ['Sales', 'var(--ax-pink)', 6, 4, 'var(--ax-white)'],
    ['Marketing', 'var(--ax-amber)', 6, 2, 'var(--ax-navy)'],
    ['Delivery', 'var(--ax-cyan)', 5, 6, 'var(--ax-white)'],
    ['Service', 'var(--ax-cyan-light)', 3, 5, 'var(--ax-navy)'],
    ['Operations', 'var(--ax-green)', 4, 6, 'var(--ax-navy)'],
    ['Finance', 'var(--ax-purple)', 4, 3, 'var(--ax-white)'],
    ['People', 'var(--ax-pink-light)', 3, 2, 'var(--ax-navy)'],
    ['Compliance', 'var(--ax-slate-light)', 2, 6, 'var(--ax-white)'],
  ];
  const PALE = ['var(--ax-cyan-light)', 'var(--ax-pink-light)'];
  const JOB = [
    ['card', 'page', 'chart', 'envelope', 'calendar', 'target'],
    ['pencil', 'megaphone', 'target', 'chart', 'calendar', 'envelope'],
    ['box', 'calendar', 'clock', 'chat', 'flag', 'page'],
    ['chat', 'envelope', 'people', 'page', 'calendar', 'flag'],
    ['clock', 'box', 'flag', 'target', 'chart', 'page'],
    ['pound', 'page', 'chart', 'clock', 'calendar', 'flag'],
    ['people', 'calendar', 'chat', 'flag', 'page', 'clock'],
    ['shield', 'page', 'clock', 'flag', 'box', 'chart'],
  ];
  const ICON = {
    knows: '<path d="M17 27H41L49 37H83V74H17Z"/>',
    loop: '<path d="M76 41A28 28 0 0 0 25 39M24 59A28 28 0 0 0 75 61"/><path d="M22 23L24 40L41 39M78 77L76 60L59 61"/>',
    card: '<circle cx="37" cy="42" r="11"/><path d="M21 72C24 55 50 55 53 72M63 40H81M63 56H81"/>',
    page: '<path d="M28 17H60L74 31V83H28Z"/><path d="M39 43H63M39 56H63M39 69H54"/>',
    calendar: '<path d="M20 28H80V78H20ZM20 45H80M35 19V35M65 19V35"/>',
    chart: '<path d="M24 78V55M43 78V32M62 78V47M81 78V39"/>',
    envelope: '<path d="M18 28H82V72H18ZM20 31L50 55L80 31"/>',
    target: '<circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="11"/>',
    pencil: '<path d="M26 76L31 58L64 25L76 37L43 70ZM56 33L68 45"/>',
    megaphone: '<path d="M21 42H36L70 24V76L36 60H21ZM36 61L42 81"/>',
    pound: '<path d="M67 30C58 19 40 24 40 41V66C40 72 36 76 31 79H71M29 53H58"/>',
    box: '<path d="M50 19L80 34V66L50 81L20 66V34ZM20 34L50 49L80 34M50 49V81"/>',
    clock: '<circle cx="50" cy="50" r="30"/><path d="M50 32V50L64 60"/>',
    chat: '<path d="M20 25H80V66H50L34 80V66H20Z"/>',
    flag: '<path d="M30 82V20M30 24H74L63 39L74 53H30"/>',
    shield: '<path d="M50 17L78 28V50C78 68 66 78 50 85C34 78 22 68 22 50V28Z"/>',
    people: '<circle cx="36" cy="37" r="11"/><circle cx="67" cy="42" r="8"/><path d="M17 76C20 54 52 54 55 76M62 59C73 55 82 62 84 72"/>',
  };
  const SALES_NAMES = [['Account', 'briefs'], ['Proposals'], ['Sales decks'], ['Outreach']];
  const PART_LABELS = [
    // lines, text anchor, x, y (screen units, in the close-up)
    [['Your', 'information'], 'end', 284, 456],
    [['Your', 'method'], 'start', 716, 456],
    [['Your', 'judgement'], 'start', 716, 616],
    [['Lessons make', 'it stronger'], 'end', 284, 616],
  ];

  // Each card is 92 by 100: a name bar, then the four parts clockwise.
  const CW = 92;
  const CH = 100;
  const QUAD = [[11, 26], [48, 26], [48, 63], [11, 63]];
  const boxX = (c) => 87 + (c % 4) * 230;
  const boxY = (c) => 300 + Math.floor(c / 4) * 414;
  const spot = (c, k) => [boxX(c) + 10 + (k % 2) * 104, boxY(c) + 336 - CH - Math.floor(k / 2) * 112];

  // Steps: one system, one function, a whole business, another business. It opens on a
  // single card: forty at once says nothing to someone who has just arrived.
  const FULL = { fx: 540, fy: 751, s: 1.06 };
  const CAMS = [{ fx: 143, fy: 586, s: 4.3 }, { fx: 195, fy: 505, s: 2.4 }, FULL, FULL];
  const LAST = CAMS.length - 1;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const num = (v) => v.toFixed(2);

  // Value of a per-step list at t, with an optional stagger (0 to 0.5) inside the transition.
  const at = (list, t, delay = 0) => {
    const i = clamp(Math.floor(t), 0, LAST - 1);
    const p = clamp((t - i - delay) / 0.5, 0, 1);
    return lerp(list[i], list[i + 1], ease(p));
  };

  const camera = (t) => {
    const i = clamp(Math.floor(t), 0, LAST - 1);
    const a = CAMS[i];
    const b = CAMS[i + 1];
    const p = ease(clamp(t - i, 0, 1));
    const s = Math.exp(lerp(Math.log(a.s), Math.log(b.s), p));
    const q = Math.abs(a.s - b.s) < 0.01 ? p : (1 / a.s - 1 / s) / (1 / a.s - 1 / b.s);
    return { fx: lerp(a.fx, b.fx, q), fy: lerp(a.fy, b.fy, q), s };
  };
  const screen = (cam, x, y) => [500 + (x - cam.fx) * cam.s, 500 + (y - cam.fy) * cam.s];

  const rect = (x, y, w, h, r, fill, extra = '') =>
    `<rect x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" rx="${r}" style="fill:${fill}"${extra}/>`;
  const text = (x, y, size, fill, body, anchor = 'middle', weight = 700) =>
    `<text x="${num(x)}" y="${num(y)}" text-anchor="${anchor}" style="fill:${fill};font-size:${size}px;font-weight:${weight}">${body}</text>`;
  const fade = (g, o) => (o < 0.995 ? `<g opacity="${o.toFixed(3)}">${g}</g>` : g);

  const card = (c, k, x, y) => {
    const [, colour, , , ink] = FN[c];
    const edge = PALE.includes(colour) ? 'var(--ax-navy)' : colour;
    let out = rect(x, y, CW, CH, 11, 'var(--ax-white)')
      + `<path d="M${num(x)} ${num(y + 22)}V${num(y + 11)}Q${num(x)} ${num(y)} ${num(x + 11)} ${num(y)}H${num(x + CW - 11)}Q${num(x + CW)} ${num(y)} ${num(x + CW)} ${num(y + 11)}V${num(y + 22)}Z" style="fill:${colour}"/>`
      + rect(x, y, CW, CH, 11, 'none', ` stroke="${edge}" stroke-width="3.5"`);
    QUAD.forEach(([qx, qy], i) => {
      const px = x + qx;
      const py = y + qy;
      out += rect(px, py, 33, 33, 7, colour);
      const move = `translate(${num(px)} ${num(py)}) scale(0.33)`;
      const line = 'fill:none;stroke-width:7;stroke-linecap:round;stroke-linejoin:round';
      if (i === 2) {
        out += `<g transform="${move}"><circle cx="50" cy="50" r="32" style="fill:var(--ax-white)"/><path d="M36 51L47 62L66 39" style="stroke:var(--ax-green);${line};stroke-width:10"/></g>`;
      } else {
        const icon = i === 0 ? ICON.knows : i === 1 ? ICON[JOB[c][k]] : ICON.loop;
        out += `<g transform="${move}" style="stroke:${ink};${line}">${icon}</g>`;
      }
    });
    return out;
  };

  const emptySlot = (x, y) =>
    rect(x + 2, y + 2, CW - 4, CH - 4, 10, 'var(--ax-white)', ' stroke="var(--ax-slate-light)" stroke-width="2" stroke-dasharray="7 6"');

  const draw = (value) => {
    const t = clamp(value, 0, LAST);
    const cam = camera(t);
    let back = '';
    let front = '';
    let labels = '';

    const shared = at([0, 0, 1, 1], t);
    if (shared > 0.01) back += fade(rect(87, 1134, 906, 68, 16, 'var(--ax-navy)'), shared);

    FN.forEach(([name, , first, second], c) => {
      const boxed = at([0, c === 0 ? 1 : 0, 1, 1], t, c * 0.04);
      if (boxed > 0.01) {
        back += fade(rect(boxX(c), boxY(c), 216, 400, 18, 'var(--ax-white)', ' stroke="var(--ax-border)" stroke-width="2"'), boxed);
        const [lx, ly] = screen(cam, boxX(c) + 108, boxY(c) + 372);
        labels += fade(text(lx, ly + 10, 30, 'var(--ax-navy)', name), boxed);
      }

      // Room for the next one, in the first business and then in the second.
      [[first, at([0, 0, 1, 0], t, 0.25)], [second, at([0, 0, 0, 1], t, 0.45)]].forEach(([k, o]) => {
        if (k < 6 && o > 0.01) back += fade(emptySlot(...spot(c, k)), o);
      });

      for (let k = 0; k < Math.max(first, second); k += 1) {
        const inFirst = k < first ? 1 : 0;
        const hero = c === 0 && k === 0;
        const inFunction = c === 0 && k < SALES_NAMES.length ? 1 : 0;
        const o = at([hero ? 1 : 0, inFunction, inFirst, k < second ? 1 : 0], t, hero ? 0 : Math.min(0.45, c * 0.03 + k * 0.05));
        if (o <= 0.01) continue;
        const [x, y] = spot(c, k);
        const dy = -30 * (1 - o);
        front += fade(card(c, k, x, y + dy), o);
        if (c === 0 && k < SALES_NAMES.length) {
          const named = at([hero ? 1 : 0, 1, 0, 0], t, 0.3);
          if (named > 0.01) {
            const lines = SALES_NAMES[k];
            const size = lines.length > 1 ? 9 : 11;
            lines.forEach((word, i) => {
              const ty = y + dy + (lines.length > 1 ? 10 + i * 9 : 15.5);
              front += fade(text(x + CW / 2, ty, size, 'var(--ax-white)', word), named * o);
            });
          }
        }
      }
    });

    // The two places in sales still to be chosen.
    const next = at([0, 1, 0, 0], t, 0.35);
    if (next > 0.01) {
      [4, 5].forEach((k) => {
        const [x, y] = spot(0, k);
        front += fade(
          emptySlot(x, y)
            + text(x + CW / 2, y + 46, 12, 'var(--ax-navy)', 'Your')
            + text(x + CW / 2, y + 62, 12, 'var(--ax-navy)', 'next one'),
          next,
        );
      });
    }

    if (shared > 0.01) {
      const [sx, sy] = screen(cam, 540, 1168);
      const other = at([0, 0, 0, 1], t);
      [['Your information, shared by every system', 1 - other], ['A different business, a different set', other]].forEach(([words, o]) => {
        if (o > 0.01) labels += fade(text(sx, sy + 10, 29, 'var(--ax-white)', words), shared * o);
      });
    }

    PART_LABELS.forEach(([lines, anchor, x, y], i) => {
      const o = at([1, 0, 0, 0], t, 0.1 + i * 0.13);
      if (o <= 0.01) return;
      labels += fade(lines.map((line, j) => text(x, y + j * 40, 36, 'var(--ax-navy)', line, anchor)).join(''), o);
    });

    return `<g transform="translate(500 500) scale(${cam.s.toFixed(4)}) translate(${num(-cam.fx)} ${num(-cam.fy)})">${back}${front}</g>${labels}`;
  };

  // A complete picture of one step, for the page as it is built.
  const still = (step, label, viewBox = '0 0 1000 1000', plain = false) => {
    // plain drops the small words from thumbnails too small to read them
    const picture = plain ? draw(step).replace(/<text[^>]*>[^<]*<\/text>/g, '') : draw(step);
    return `<svg class="ax-story__svg" viewBox="${viewBox}" role="img" aria-label="${label}">${picture}</svg>`;
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = { draw, still, steps: CAMS.length };
    return;
  }

  const root = document.querySelector('[data-story]');
  if (!root) return;
  const canvas = root.querySelector('[data-story-canvas]');
  const steps = Array.from(root.querySelectorAll('[data-story-step]'));
  if (!canvas || !steps.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('is-enhanced');

  let shown = 0;
  let target = 0;
  let frame = 0;
  let last = 0;

  const paint = () => {
    canvas.innerHTML = draw(shown);
  };

  // About a second per step, faster when the visitor has jumped several.
  const tick = (now) => {
    const dt = Math.min(64, now - last) / 1000;
    last = now;
    const gap = target - shown;
    const move = Math.max(1, Math.abs(gap) * 1.6) * dt * 0.95;
    shown = Math.abs(gap) <= move ? target : shown + Math.sign(gap) * move;
    paint();
    frame = shown === target ? 0 : requestAnimationFrame(tick);
  };

  const goTo = (step) => {
    if (step === target) return;
    target = step;
    if (reduced.matches) {
      shown = step;
      paint();
      return;
    }
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  let queued = false;
  const measure = () => {
    queued = false;
    // The step in view is the last one whose text has crossed this line. On phones the
    // picture covers the top half of the screen, so the line sits lower.
    const line = window.innerHeight * (window.innerWidth >= 900 ? 0.55 : 0.82);
    let active = 0;
    steps.forEach((step, i) => {
      if (step.getBoundingClientRect().top < line) active = i;
    });
    steps.forEach((step, i) => step.classList.toggle('is-active', i === active));
    goTo(active);
  };
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(measure);
  };

  // On phones the pinned picture covers the top of the screen: keep a focused link below it.
  const stage = canvas.closest('.ax-story__stage') || canvas;
  root.addEventListener('focusin', (event) => {
    if (window.innerWidth >= 900 || window.innerHeight <= 500 || !event.target.closest('[data-story-step]')) return;
    requestAnimationFrame(() => {
      // measured from where the picture sits when pinned, not where it happens to be now
      const pinned = (parseFloat(getComputedStyle(stage).top) || 0) + stage.offsetHeight;
      const hidden = pinned + 16 - event.target.getBoundingClientRect().top;
      if (hidden > 0) window.scrollBy({ top: -hidden, behavior: 'instant' });
    });
  });

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  paint();
  measure();
})();
