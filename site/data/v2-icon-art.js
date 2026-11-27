/* «Словник іконок»: чіткі векторні ілюстрації панелей платформи (намальовано за оригінальними кадрами 26.11.2026,
   кольори й форми — як в інтерфейсі). Повний оригінальний кадр відкривається кліком (поле full у v2-icons.js). */
(function () {
  const I = HC.icons || {};
  I.clip = I.clip || '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 5.5l-4.6 4.6a1.4 1.4 0 002 2l5-5a2.6 2.6 0 00-3.7-3.7l-5.2 5.2a3.8 3.8 0 005.4 5.4l4-4" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>';
  const OR = '#FF5A1F', BLUE = '#5B8DEF', LAV = '#E3E1FB', LAVI = '#7A6FE0', INK = '#25272D', MUTE = '#9AA0AA', LINE = '#E4E6EB';
  const ic = (n, x, y, s, c) => (I[n] || '').replace('<svg ', `<svg x="${x}" y="${y}" width="${s}" height="${s}" style="color:${c || INK}" `);
  const circ = (cx, cy, r, fill, stroke) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}"` : ''}/>`;
  const btn = (n, cx, cy, c, bg) => circ(cx, cy, 15, bg || '#F3F4F6') + ic(n, cx - 8, cy - 8, 16, c);
  const pill = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" filter="url(#sh)"/>`;
  const txt = (x, y, t, o) => { o = o || {}; return `<text x="${x}" y="${y}" font-family="Inter,Segoe UI,Arial" font-size="${o.s || 12}" font-weight="${o.w || 400}" fill="${o.c || INK}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${t}</text>`; };
  const tag = (x, y, t, bg) => { const w = t.length * 6.2 + 12; return `<rect x="${x}" y="${y}" width="${w}" height="16" rx="4" fill="${bg || BLUE}"/>${txt(x + 6, y + 12, t, { s: 10, w: 700, c: '#fff' })}`; };
  const toggle = (x, y, on) => `<rect x="${x}" y="${y}" width="38" height="20" rx="10" fill="${on ? BLUE : '#E8EAEE'}"/>${circ(on ? x + 28 : x + 10, y + 10, 8, '#fff')}`;
  const svg = (inner, h) => `<svg class="ic-art" viewBox="0 0 300 ${h || 220}" role="img" xmlns="http://www.w3.org/2000/svg"><defs><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#1c1e23" flood-opacity=".12"/></filter></defs><rect width="300" height="${h || 220}" fill="#F1F1F1"/>${inner}</svg>`;

  HC.iconArt = {
    'left': () => svg(`${pill(100, 10, 100, 330, 14)}
      ${txt(150, 40, 'exa', { s: 20, w: 800, a: 'middle' })}${txt(150, 60, 'site', { s: 18, w: 800, a: 'middle' })}
      ${circ(140, 78, 2.5, OR)}<rect x="128" y="86" width="24" height="16" rx="2" fill="${OR}"/><rect x="136" y="104" width="8" height="2" fill="${OR}"/>
      <rect x="160" y="84" width="11" height="20" rx="3" fill="none" stroke="${MUTE}" stroke-width="1.4"/>
      ${txt(150, 134, 'Сітка', { s: 11, c: MUTE, a: 'middle' })}${toggle(131, 142, false)}
      <line x1="108" y1="174" x2="192" y2="174" stroke="${LINE}"/>
      ${txt(150, 192, 'Відображати', { s: 11, c: MUTE, a: 'middle' })}${txt(150, 206, 'приховане', { s: 11, c: MUTE, a: 'middle' })}${toggle(131, 214, true)}
      <line x1="108" y1="246" x2="192" y2="246" stroke="${LINE}"/>
      ${txt(150, 264, 'Хедер', { s: 11, c: MUTE, a: 'middle' })}<rect x="122" y="272" width="56" height="30" rx="3" fill="#fff" stroke="${LINE}"/><rect x="128" y="280" width="44" height="4" rx="2" fill="#D3D6DC"/>
      ${txt(150, 320, 'Зона 1', { s: 11, c: MUTE, a: 'middle' })}<rect x="122" y="326" width="56" height="10" rx="2" fill="#7E8F84"/>`, 350),
    'preview': () => svg(`${txt(150, 70, 'Праворуч унизу робочої області', { s: 12, c: MUTE, a: 'middle' })}
      ${circ(150, 130, 32, '#fff')}<circle cx="150" cy="130" r="32" fill="none" stroke="${LINE}" stroke-width="5"/>${ic('preview', 136, 116, 28, INK)}`),
    'sitemap': () => svg(`${pill(24, 18, 44, 214, 22)}
      ${ic('drag', 37, 30, 18)}${btn('plus', 46, 72)}${btn('eye', 46, 108)}${btn('pencil', 46, 144)}${btn('clip', 46, 180, MUTE)}${btn('trash', 46, 216 - 0)}
      ${tag(86, 92, 'Item')}<rect x="86" y="108" width="196" height="54" rx="2" fill="#fff" stroke="${BLUE}" stroke-width="2"/>
      ${txt(100, 141, 'Про нас', { s: 17 })}${ic('comment', 172, 128, 16, MUTE)}`, 245),
    'zone': () => svg(`<rect x="130" y="30" width="150" height="170" fill="#fff" stroke="#8C84E8" stroke-dasharray="4 3"/>
      <rect x="96" y="30" width="34" height="170" rx="8" fill="${LAV}"/>
      ${ic('gear', 105, 40, 16, LAVI)}${ic('half', 105, 64, 16, LAVI)}${ic('up', 105, 88, 16, '#B5B0F0')}${ic('down', 105, 112, 16, '#B5B0F0')}
      ${txt(119, 190, 'Зона 1', { s: 11, c: LAVI, rot: -90 })}
      ${ic('plus', 60, 22, 18, INK)}${ic('plus', 60, 192, 18, INK)}
      <rect x="160" y="96" width="92" height="30" rx="15" fill="${OR}"/>${txt(206, 116, 'Додати блок +', { s: 11, c: '#fff', w: 600, a: 'middle' })}`),
    'block': () => svg(`${tag(70, 34, 'Базові блоки · КЛ: 1 · КП: 24')}
      <rect x="70" y="50" width="200" height="150" fill="#fff" stroke="${BLUE}" stroke-width="2"/>
      <rect x="86" y="70" width="80" height="60" rx="6" fill="#9DB7D6"/><rect x="178" y="80" width="78" height="9" rx="3" fill="#C9CDD4"/><rect x="178" y="96" width="64" height="6" rx="3" fill="#E1E3E8"/><rect x="178" y="108" width="70" height="6" rx="3" fill="#E1E3E8"/>
      ${pill(20, 52, 40, 112, 20)}${btn('gear', 40, 74)}${btn('eye', 40, 108)}${btn('trash', 40, 142)}
      ${circ(286, 62, 9, BLUE)}${ic('up', 279, 55, 14, '#fff')}${circ(286, 84, 9, '#AFC6F3')}${ic('down', 279, 77, 14, '#fff')}`),
    'announce': () => svg(`${tag(90, 40, 'Картка')}<rect x="90" y="56" width="180" height="140" rx="8" fill="#fff" stroke="${BLUE}" stroke-width="2"/>
      <rect x="102" y="68" width="156" height="80" rx="6" fill="#C99A6B"/><rect x="102" y="158" width="120" height="8" rx="3" fill="#C9CDD4"/><rect x="102" y="174" width="90" height="6" rx="3" fill="#E1E3E8"/>
      ${pill(30, 60, 44, 80, 22)}${btn('pencil', 52, 82)}${btn('clip', 52, 118)}`),
    'quick': () => svg(`${pill(16, 86, 268, 48, 24)}
      <rect x="26" y="96" width="86" height="28" rx="14" fill="#F3F4F6"/>${txt(69, 115, 'Додати блок', { s: 11, w: 600, a: 'middle' })}<line x1="122" y1="98" x2="122" y2="122" stroke="${LINE}"/>
      ${['ttl', 'txt', 'gap', 'quo', 'img'].map((t, i) => circ(144 + i * 31, 110, 13, '#F3F4F6') + txt(144 + i * 31, 114, t, { s: 10, w: 600, a: 'middle' })).join('')}`),
    'dialog': () => svg(`${pill(90, 80, 120, 60, 30)}${circ(122, 110, 20, '#ECEDEF')}${ic('x', 112, 100, 20, MUTE)}${circ(178, 110, 20, OR)}${ic('check', 168, 100, 20, '#fff')}
      ${txt(100, 172, 'Скасувати', { s: 11, c: MUTE, a: 'middle' })}${txt(205, 172, 'Підтвердити', { s: 11, c: MUTE, a: 'middle' })}<line x1="118" y1="128" x2="104" y2="158" stroke="${LINE}"/><line x1="182" y1="128" x2="200" y2="158" stroke="${LINE}"/>`)
  };
})();
