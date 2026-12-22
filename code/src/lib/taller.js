// Piezas isométricas del taller. Devuelven SVG como texto y las comparten la escena y las tarjetas.
// Ejes: x hacia abajo a la derecha, y hacia abajo a la izquierda, z hacia arriba.
const U = 30;
const r1 = (n) => Math.round(n * 10) / 10;
const P = (x, y, z) => [r1((x - y) * 0.866 * U), r1(((x + y) * 0.5 - z) * U)];

function tono(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(f > 1 ? v + (255 - v) * (f - 1) : v * f),
  );
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

const cara = (pts, fill, extra = '') =>
  `<polygon points="${pts.map((p) => P(...p).join()).join(' ')}" fill="${fill}" ${extra}/>`;

function caja(x, y, z, w, d, h, c, cImpar = c) {
  const X = x + w, Y = y + d, Z = z + h;
  return (
    cara([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], tono(c, 0.88)) +
    cara([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]], tono(cImpar, 0.72)) +
    cara([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], tono(c, 1.12))
  );
}

const grupo = (clase, s) => `<g class="${clase}">${s}</g>`;

// --- Objetos: ocupan unas 2 x 2 unidades desde (x, y, z) ---

function agenda(x, y, z) {
  let s = caja(x, y, z, 1.6, 2, 0.12, '#2f6f8f') + caja(x + 0.05, y + 0.05, z + 0.12, 1.45, 1.88, 0.34, '#fff4dc');
  ['#e4572e', '#f2b134', '#4f9d69', '#8a6bbe'].forEach((c, i) => {
    s += caja(x + 1.5, y + 0.15 + i * 0.44, z + 0.2, 0.24, 0.34, 0.12, c);
  });
  s += caja(x, y, z + 0.46, 1.6, 2, 0.12, '#2f6f8f');
  const t = z + 0.58;
  s += cara([[x + 0.75, y + 0.6, t], [x + 1.25, y + 0.6, t], [x + 1.25, y + 1.4, t], [x + 0.75, y + 1.4, t]], '#fff4dc');
  s += cara([[x + 0.75, y + 0.45, t], [x + 0.75, y + 1.55, t], [x + 0.3, y + 1, t]], '#f2b134');
  return s;
}

function bambu(x, y, z) {
  let s = caja(x + 0.2, y + 0.2, z, 1.4, 1.4, 0.6, '#c8553d');
  s += cara([[x + 0.32, y + 0.32, z + 0.6], [x + 1.48, y + 0.32, z + 0.6], [x + 1.48, y + 1.48, z + 0.6], [x + 0.32, y + 1.48, z + 0.6]], '#5b3a29');
  const tallo = (a, b, n, c) => {
    let k = '';
    for (let i = 0; i < n; i++) {
      k += caja(a, b, z + 0.6 + i * 0.5, 0.26, 0.26, 0.44, c);
      k += caja(a - 0.03, b - 0.03, z + 1.04 + i * 0.5, 0.32, 0.32, 0.06, tono(c, 0.8));
    }
    return k;
  };
  const hoja = (a, b, h, dx, dy) =>
    cara([[a, b, h], [a + dx * 0.5 + dy * 0.18, b + dy * 0.5 - dx * 0.18, h + 0.28], [a + dx, b + dy, h + 0.12], [a + dx * 0.5, b + dy * 0.5, h - 0.06]], '#3d8b4f');
  s += grupo('mece', tallo(x + 0.45, y + 0.4, 5, '#7dbb5b') + hoja(x + 0.6, y + 0.5, z + 2.9, 0.9, -0.1) + hoja(x + 0.5, y + 0.6, z + 2.4, -0.1, 0.9) +
    tallo(x + 1.15, y + 0.5, 3, '#93c866') + hoja(x + 1.3, y + 0.6, z + 1.9, 0.8, 0) +
    tallo(x + 0.6, y + 1.05, 4, '#6cab4f') + hoja(x + 0.7, y + 1.2, z + 2.3, 0, 0.8));
  return s;
}

function claqueta(x, y, z) {
  const Y = y + 1.1;
  const franjas = (z0, h) => {
    let k = '';
    for (let i = 0; i < 4; i++) {
      const a = x + 0.08 + i * 0.5;
      k += cara([[a, Y, z0], [a + 0.25, Y, z0], [a + 0.42, Y, z0 + h], [a + 0.17, Y, z0 + h]], '#fff4dc');
    }
    return k;
  };
  let s = caja(x, y + 0.85, z, 2.1, 0.25, 1.3, '#3b3347');
  s += [0.75, 0.5].map((h) => cara([[x + 0.15, Y, z + h], [x + 1.1, Y, z + h], [x + 1.1, Y, z + h + 0.05], [x + 0.15, Y, z + h + 0.05]], '#a99fb8')).join('');
  s += cara([[x + 1.25, Y, z + 0.12], [x + 1.95, Y, z + 0.12], [x + 1.95, Y, z + 0.9], [x + 1.25, Y, z + 0.9]], '#f2b134');
  s += [0.7, 0.52, 0.34].map((h) => cara([[x + 1.35, Y, z + h], [x + 1.82, Y, z + h], [x + 1.82, Y, z + h + 0.04], [x + 1.35, Y, z + h + 0.04]], '#8a5a12')).join('');
  s += franjas(z + 1.03, 0.26);
  const [ox, oy] = P(x, Y, z + 1.32);
  s += `<g transform="rotate(-17 ${ox} ${oy})"><g class="golpe" style="transform-origin:${ox}px ${oy}px">${caja(x, y + 0.85, z + 1.32, 2.1, 0.25, 0.28, '#3b3347')}${franjas(z + 1.33, 0.26)}</g></g>`;
  return s;
}

function atalaya(x, y, z) {
  let s = caja(x + 0.1, y + 0.1, z, 1.7, 1.7, 0.3, '#8b7f95') + caja(x + 0.3, y + 0.3, z + 0.3, 1.3, 1.3, 0.25, '#a297ac');
  s += caja(x + 0.55, y + 0.55, z + 0.55, 0.8, 0.8, 1.25, '#d9cbb8');
  s += cara([[x + 0.8, y + 1.35, z + 0.55], [x + 1.1, y + 1.35, z + 0.55], [x + 1.1, y + 1.35, z + 1.1], [x + 0.8, y + 1.35, z + 1.1]], '#5a4a5f');
  s += caja(x + 0.3, y + 0.3, z + 1.8, 1.3, 1.3, 0.14, '#c8553d');
  s += caja(x + 0.45, y + 0.45, z + 1.94, 1, 1, 0.55, '#4b5f8a');
  s += grupo('luz', cara([[x + 0.55, y + 1.45, z + 2.04], [x + 1.35, y + 1.45, z + 2.04], [x + 1.35, y + 1.45, z + 2.38], [x + 0.55, y + 1.45, z + 2.38]], '#ffe08a') +
    cara([[x + 1.45, y + 0.55, z + 2.04], [x + 1.45, y + 1.35, z + 2.04], [x + 1.45, y + 1.35, z + 2.38], [x + 1.45, y + 0.55, z + 2.38]], '#ffc94d'));
  const a = [x + 0.95, y + 0.95, z + 3.1], b = z + 2.49, i = 0.32, f = 1.58;
  s += cara([[x + i, y + f, b], [x + f, y + f, b], a], '#e4572e') + cara([[x + f, y + i, b], [x + f, y + f, b], a], '#b53f1e');
  return s;
}

function esfera(x, y, z) {
  const [cx, cy] = P(x + 0.9, y + 0.9, z + 1.3);
  let s = caja(x + 0.35, y + 0.35, z, 1.1, 1.1, 0.35, '#4a4560');
  const oct = (r, c, dx = 0, dy = 0) => {
    const p = [];
    for (let i = 0; i < 10; i++) p.push([r1(cx + dx + r * Math.cos((i * Math.PI) / 5)), r1(cy + dy + r * Math.sin((i * Math.PI) / 5))].join());
    return `<polygon points="${p.join(' ')}" fill="${c}"/>`;
  };
  s += `<path d="M${cx - 38} ${cy}a38 12 0 0 1 76 0" transform="rotate(-18 ${cx} ${cy})" fill="none" stroke="#7fa8c9" stroke-width="3"/>`;
  s += oct(26, '#2f7fb8') + oct(20, '#4fa9dc', -2, -2) + oct(12, '#9adcf7', -5, -5) + oct(5, '#ffffff', -9, -9);
  s += `<path d="M${cx - 38} ${cy}a38 12 0 0 0 76 0" transform="rotate(-18 ${cx} ${cy})" fill="none" stroke="#b9d6ea" stroke-width="3"/>`;
  return s;
}

function sabana(x, y, z) {
  const q = (a, b, c) => [x + a, y + b, z + c];
  const c = '#dfe5ee';
  return grupo('sabana',
    cara([q(0, 1.9, 0), q(0.5, 2, 0.12), q(1, 1.9, 0), q(1.5, 2, 0.1), q(1.9, 1.9, 0), q(1.35, 1.35, 1.9), q(0.45, 1.35, 1.9)], tono(c, 0.93)) +
    cara([q(1.9, 1.9, 0), q(2, 1.4, 0.12), q(1.9, 0.9, 0), q(2, 0.4, 0.1), q(1.9, 0, 0), q(1.35, 0.45, 1.9), q(1.35, 1.35, 1.9)], tono(c, 0.78)) +
    cara([q(0.45, 0.45, 1.9), q(1.35, 0.45, 1.9), q(1.35, 1.35, 1.9), q(0.45, 1.35, 1.9)], '#f6f8fb') +
    cara([q(0.5, 2, 0.12), q(0.75, 1.35, 1.9), q(0.95, 1.35, 1.9)], tono(c, 0.84)) +
    cara([q(2, 1.4, 0.12), q(1.35, 1.05, 1.9), q(1.35, 0.85, 1.9)], tono(c, 0.68)));
}

function boceto(x, y, z) {
  // Papel de pie con un trazo que se dibuja solo.
  const p = (a, h) => P(x + a, y + 1, z + h).join(' ');
  return caja(x, y + 0.8, z, 2, 0.2, 2, '#c99a62') +
    cara([[x + 0.25, y + 1, z + 0.25], [x + 1.75, y + 1, z + 0.25], [x + 1.75, y + 1, z + 1.75], [x + 0.25, y + 1, z + 1.75]], '#fffaf0') +
    `<path class="trazo" pathLength="1" d="M${p(0.5, 0.5)}L${p(0.5, 1.1)}L${p(1, 1.5)}L${p(1.5, 1.1)}L${p(1.5, 0.5)}Z" fill="none" stroke="#3b3347" stroke-width="2.5"/>`;
}

const llave = (x, y, z) =>
  grupo('herramienta', caja(x, y, z, 1.1, 0.2, 0.12, '#9aa3b5') + caja(x + 1.1, y - 0.12, z, 0.16, 0.44, 0.12, '#7c869b') + caja(x + 1.26, y - 0.12, z, 0.22, 0.13, 0.12, '#7c869b') + caja(x + 1.26, y + 0.19, z, 0.22, 0.13, 0.12, '#7c869b'));

const OBJETOS = { agenda, bambu, claqueta, atalaya, esfera, boceto };
export const NOMBRES_OBJETOS = Object.keys(OBJETOS);

/** Ilustración de una tarjeta: el objeto en su estado. */
export function objeto(nombre, estado) {
  const dibujo = estado === 'en-mente' ? boceto : OBJETOS[nombre];
  const base = { terminado: '#5f9e72', 'en-curso': '#d9883f', parado: '#7d8fa8', 'en-mente': '#d8a72e' }[estado];
  let s = caja(-0.4, -0.4, -0.3, 3.1, 3.1, 0.3, base);
  s += grupo('pieza', dibujo(0.1, 0, 0));
  if (estado === 'en-curso') s += llave(0.7, 2.35, 0);
  if (estado === 'parado') s += sabana(0, -0.1, 0);
  return `<svg viewBox="-84 -84 168 176" aria-hidden="true" focusable="false">${s}</svg>`;
}

function panda(x, y, z) {
  const B = '#fbf7ef', N = '#352f3d';
  const cx = x + 2.05;
  let s = grupo('respira', caja(x, y, z, 1.7, 1.4, 1, B));
  s += caja(x + 0.1, y + 1.3, z, 0.6, 0.4, 0.35, N) + caja(x + 1.15, y - 0.02, z, 0.5, 1.44, 1.02, N);
  s += caja(x + 1.7, y + 1.05, z, 0.95, 0.4, 0.28, N) + caja(x + 1.7, y - 0.05, z, 0.95, 0.35, 0.28, N);
  s += caja(x + 1.5, y + 0.1, z + 0.2, 1.05, 1.2, 0.95, B);
  s += caja(x + 1.75, y + 0.08, z + 1.15, 0.25, 0.32, 0.26, N) + caja(x + 1.75, y + 1, z + 1.15, 0.25, 0.32, 0.26, N);
  const X = cx + 0.5, m = (a, b, h, k, c) => cara([[X, y + a, z + h], [X, y + b, z + h], [X, y + b, z + k], [X, y + a, z + k]], c);
  s += m(0.22, 0.52, 0.6, 0.92, N) + m(0.88, 1.18, 0.6, 0.92, N) + m(0.28, 0.46, 0.72, 0.77, B) + m(0.94, 1.12, 0.72, 0.77, B) + m(0.6, 0.8, 0.45, 0.58, N);
  const [zx, zy] = P(x + 2.2, y + 0.4, z + 1.9);
  s += `<g class="zzz" aria-hidden="true"><text x="${zx}" y="${zy}">z</text><text x="${zx + 13}" y="${zy - 15}" font-size="21">z</text></g>`;
  return s;
}

/** Escena completa. zonas: { estado: etiqueta accesible } solo para los estados con proyectos. */
export function escena(proyectos, zonas) {
  const zona = (estado, s) =>
    zonas[estado]
      ? `<a href="#proyectos" class="zona" data-zona="${estado}" aria-label="${zonas[estado]}">${s}</a>`
      : `<g>${s}</g>`;
  const de = (e) => proyectos.filter((p) => p.estado === e);
  const muroX = (y0, y1, z0, z1, c, extra) => cara([[0, y0, z0], [0, y1, z0], [0, y1, z1], [0, y0, z1]], c, extra);
  const muroY = (x0, x1, z0, z1, c, extra) => cara([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], c, extra);

  // Habitación
  let s = caja(-0.3, -0.3, -0.5, 12.8, 10.8, 0.5, '#b9794a');
  for (let i = 1; i < 10; i++) s += cara([[0, i, 0], [12.5, i, 0], [12.5, i + 0.05, 0], [0, i + 0.05, 0]], '#a8693d');
  s += caja(-0.3, -0.3, 0, 0.3, 10.8, 6.8, '#3f8f86', '#58a99c') + caja(0, -0.3, 0, 12.5, 0.3, 6.8, '#4fa195');
  s += muroX(0, 10.5, 0, 0.35, '#2f6f68') + muroY(0, 12.5, 0, 0.35, '#3a7f77');

  // Ventana
  s += muroY(0.9, 4.1, 2.9, 5.9, '#fff4dc') + muroY(1.1, 3.9, 3.1, 5.7, '#a9dcec', 'class="cielo"');
  const [lx, ly] = P(3.1, 0, 4.9);
  s += `<circle cx="${lx}" cy="${ly}" r="13" class="astro"/>` + muroY(2.42, 2.58, 3.1, 5.7, '#fff4dc') + muroY(1.1, 3.9, 4.32, 4.48, '#fff4dc');

  // Corcho: en mente
  let corcho = muroX(2.2, 8.4, 2.1, 5.6, '#8a5a34') + muroX(2.4, 8.2, 2.3, 5.4, '#d3a56c');
  const ideas = de('en-mente');
  [[2.9, 3.2], [4.7, 3.7], [6.4, 3]].forEach(([y, z], i) => {
    corcho += ideas[i]
      ? muroX(y, y + 1.3, z, z + 1.5, '#fffaf0') + muroX(y + 0.55, y + 0.75, z + 1.3, z + 1.45, '#e4572e')
      : muroX(y, y + 1.3, z, z + 1.5, 'none', 'stroke="#8a5a34" stroke-width="2" stroke-dasharray="5 5"');
  });
  s += zona('en-mente', corcho);

  // Estantería: terminados
  const hechos = de('terminado');
  let balda = '';
  [5.3, 7.6, 9.9].forEach((x, i) => {
    if (!hechos[i]) balda += muroY(x, x + 1.6, 4.5, 6, 'none', 'stroke="#d8f0e6" stroke-width="2" stroke-dasharray="5 5" opacity=".75"');
  });
  balda += caja(4.9, 0, 4.1, 7.1, 1.5, 0.22, '#e0aa6a');
  hechos.slice(0, 3).forEach((p, i) => (balda += OBJETOS[p.objeto](5.2 + i * 2.3, -0.2, 4.32)));
  s += zona('terminado', balda);

  // Lámpara
  s += `<g class="lampara" data-lampara>` + caja(0.9, 1.2, 0, 1.1, 1.1, 0.15, '#3b3347') + caja(1.38, 1.68, 0.15, 0.14, 0.14, 3.6, '#3b3347');
  s += `<g class="haz">${cara([[0.6, 2.6, 3.7], [2.3, 0.9, 3.7], [4.6, 0.6, 0], [0.6, 4.6, 0]], '#ffd873', 'opacity=".28"')}</g>`;
  s += caja(0.95, 1.25, 3.6, 1, 1, 0.75, '#f2b134') + '</g>';

  // Banco de trabajo: en curso
  let banco = caja(3.5, 2.8, 0, 0.35, 0.35, 1.7, '#8a5a34') + caja(11.4, 2.8, 0, 0.35, 0.35, 1.7, '#8a5a34') + caja(3.5, 5, 0, 0.35, 0.35, 1.7, '#8a5a34');
  banco += caja(3.7, 3, 0.5, 7.8, 2.1, 0.12, '#c98d52') + caja(11.4, 5, 0, 0.35, 0.35, 1.7, '#8a5a34');
  banco += caja(3.3, 2.6, 1.7, 8.7, 2.95, 0.26, '#e8b678');
  de('en-curso').slice(0, 4).forEach((p, i) => (banco += OBJETOS[p.objeto](3.5 + i * 2.15, 2.85, 1.96)));
  s += zona('en-curso', banco);

  // Alfombra, proyecto parado y panda
  s += cara([[4.2, 6.7, 0.01], [10.2, 6.7, 0.01], [10.2, 10, 0.01], [4.2, 10, 0.01]], '#f0d9a8') + cara([[4.5, 7, 0.02], [9.9, 7, 0.02], [9.9, 9.7, 0.02], [4.5, 9.7, 0.02]], '#d9694a');
  const parados = de('parado');
  if (parados.length) s += zona('parado', caja(1, 6.6, 0, 2.4, 2.4, 0.9, '#b98a58') + caja(0.9, 6.5, 0.9, 2.6, 2.6, 0.15, '#cfa06b') + OBJETOS[parados[0].objeto](1.3, 6.85, 1.05) + sabana(1.2, 6.8, 1.05));
  s += panda(5.7, 7.5, 0.02);
  return `<svg class="escena" viewBox="-292 -222 636 600" role="group">${s}</svg>`;
}
