// Láminas isométricas del taller. Devuelven SVG como texto y las comparten la escena y las fichas.
// Ejes: x hacia abajo a la derecha, y hacia abajo a la izquierda, z hacia arriba.
// Los colores del papel y la tinta salen de global.css; solo los proyectos llevan aguada de color.
const U = 30;
const r1 = (n) => Math.round(n * 10) / 10;
const P = (x, y, z) => [r1((x - y) * 0.866 * U), r1(((x + y) * 0.5 - z) * U)];

// Sin color, la cara es papel. Un color var(--...) se usa tal cual; el resto, como aguada.
const aguada = (c, p) => (!c ? 'var(--hoja)' : c.startsWith('var') ? c : `color-mix(in oklab, ${c} ${p}%, var(--hoja))`);
const puntos = (pts) => pts.map((p) => P(...p).join()).join(' ');
const cara = (pts, c, p = 60, extra = '') => `<polygon points="${puntos(pts)}" style="fill:${aguada(c, p)}" ${extra}/>`;
const linea = (a, b, clase = '') => {
  const [x1, y1] = P(...a), [x2, y2] = P(...b);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${clase}"/>`;
};

function caja(x, y, z, w, d, h, c) {
  const X = x + w, Y = y + d, Z = z + h;
  const sombra = [[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]];
  return (
    cara([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], c, 62) +
    cara(sombra, c, 82) +
    (c && !c.startsWith('var') ? `<polygon points="${puntos(sombra)}" class="rayado"/>` : '') +
    cara([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], c, 34)
  );
}

// Una pieza del despiece: k indica cuántos pasos se separa del conjunto.
const parte = (k, s) => `<g class="parte" style="--k:${k}">${s}</g>`;

const AZUL = '#3b6fb0', OCRE = '#dca23a', VERDE = '#4f8f5f', ROJO = '#c44a38', MALVA = '#7d74a8', GRIS = '#7c8798', CIAN = '#3f9cc4';

function agenda(x, y, z) {
  let hojas = caja(x + 0.05, y + 0.05, z + 0.12, 1.45, 1.88, 0.34);
  [ROJO, OCRE, VERDE, MALVA].forEach((c, i) => (hojas += caja(x + 1.5, y + 0.15 + i * 0.44, z + 0.2, 0.24, 0.34, 0.12, c)));
  const t = z + 0.58;
  const casa = [[x + 0.3, y + 1, t], [x + 0.75, y + 1.5, t], [x + 0.75, y + 1.38, t], [x + 1.25, y + 1.38, t], [x + 1.25, y + 0.62, t], [x + 0.75, y + 0.62, t], [x + 0.75, y + 0.5, t]];
  return parte(0, caja(x, y, z, 1.6, 2, 0.12, AZUL)) + parte(1, hojas) + parte(2, caja(x, y, z + 0.46, 1.6, 2, 0.12, AZUL) + cara(casa));
}

function bambu(x, y, z) {
  const maceta = caja(x + 0.2, y + 0.2, z, 1.4, 1.4, 0.6, ROJO) +
    cara([[x + 0.32, y + 0.32, z + 0.6], [x + 1.48, y + 0.32, z + 0.6], [x + 1.48, y + 1.48, z + 0.6], [x + 0.32, y + 1.48, z + 0.6]], GRIS, 70);
  const tallo = (a, b, n) => {
    let s = '';
    for (let i = 0; i < n; i++) s += caja(a, b, z + 0.6 + i * 0.5, 0.26, 0.26, 0.5, VERDE);
    return s;
  };
  const hoja = (a, b, h, dx, dy) =>
    cara([[a, b, h], [a + dx * 0.5 + dy * 0.18, b + dy * 0.5 - dx * 0.18, h + 0.28], [a + dx, b + dy, h + 0.12], [a + dx * 0.5, b + dy * 0.5, h - 0.06]], VERDE, 80);
  return parte(0, maceta) + parte(1.4,
    tallo(x + 0.45, y + 0.4, 5) + hoja(x + 0.6, y + 0.5, z + 2.9, 0.9, -0.1) + hoja(x + 0.5, y + 0.6, z + 2.4, -0.1, 0.9) +
    tallo(x + 1.15, y + 0.5, 3) + hoja(x + 1.3, y + 0.6, z + 1.9, 0.8, 0) + tallo(x + 0.6, y + 1.05, 4) + hoja(x + 0.7, y + 1.2, z + 2.3, 0, 0.8));
}

function claqueta(x, y, z) {
  const Y = y + 1.1, T = 'var(--tinta-obra)';
  const franjas = (z0) => [0, 1, 2, 3].map((i) => {
    const a = x + 0.08 + i * 0.5;
    return cara([[a, Y, z0], [a + 0.25, Y, z0], [a + 0.42, Y, z0 + 0.26], [a + 0.17, Y, z0 + 0.26]], 'var(--blanco-obra)');
  }).join('');
  const renglon = (a, b, h, c) => cara([[x + a, Y, z + h], [x + b, Y, z + h], [x + b, Y, z + h + 0.05], [x + a, Y, z + h + 0.05]], c);
  const pizarra = caja(x, y + 0.85, z, 2.1, 0.25, 1.3, T) + renglon(0.15, 1.1, 0.75, 'var(--blanco-obra)') + renglon(0.15, 1.1, 0.5, 'var(--blanco-obra)') +
    cara([[x + 1.25, Y, z + 0.12], [x + 1.95, Y, z + 0.12], [x + 1.95, Y, z + 0.9], [x + 1.25, Y, z + 0.9]], OCRE, 85) +
    [0.7, 0.5, 0.3].map((h) => renglon(1.38, 1.82, h, T)).join('') + franjas(z + 1.03);
  const [ox, oy] = P(x, Y, z + 1.32);
  return parte(0, pizarra) + parte(1, `<g class="golpe" style="transform-origin:${ox}px ${oy}px">${caja(x, y + 0.85, z + 1.32, 2.1, 0.25, 0.28, T)}${franjas(z + 1.33)}</g>`);
}

function atalaya(x, y, z) {
  const base = caja(x + 0.1, y + 0.1, z, 1.7, 1.7, 0.3, GRIS) + caja(x + 0.3, y + 0.3, z + 0.3, 1.3, 1.3, 0.25, GRIS);
  const fuste = caja(x + 0.55, y + 0.55, z + 0.55, 0.8, 0.8, 1.25) +
    cara([[x + 0.8, y + 1.35, z + 0.55], [x + 1.1, y + 1.35, z + 0.55], [x + 1.1, y + 1.35, z + 1.1], [x + 0.8, y + 1.35, z + 1.1]], 'var(--tinta-obra)');
  const cabina = caja(x + 0.3, y + 0.3, z + 1.8, 1.3, 1.3, 0.14, AZUL) + caja(x + 0.45, y + 0.45, z + 1.94, 1, 1, 0.55, AZUL) +
    cara([[x + 0.55, y + 1.45, z + 2.04], [x + 1.35, y + 1.45, z + 2.04], [x + 1.35, y + 1.45, z + 2.38], [x + 0.55, y + 1.45, z + 2.38]], OCRE, 70) +
    cara([[x + 1.45, y + 0.55, z + 2.04], [x + 1.45, y + 1.35, z + 2.04], [x + 1.45, y + 1.35, z + 2.38], [x + 1.45, y + 0.55, z + 2.38]], OCRE, 95);
  const a = [x + 0.95, y + 0.95, z + 3.1], b = z + 2.49, i = 0.32, f = 1.58;
  const der = [[x + f, y + i, b], [x + f, y + f, b], a];
  const tejado = cara([[x + i, y + f, b], [x + f, y + f, b], a], ROJO, 75) + cara(der, ROJO, 95) + `<polygon points="${puntos(der)}" class="rayado"/>`;
  return parte(0, base) + parte(1, fuste) + parte(2, cabina) + parte(3, tejado);
}

function esfera(x, y, z) {
  const [cx, cy] = P(x + 0.9, y + 0.9, z + 1.3);
  const aro = (barrido) => `<path d="M${cx - 38} ${cy}a38 12 0 0 ${barrido} 76 0" transform="rotate(-18 ${cx} ${cy})" class="aro"/>`;
  const elipse = (rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:none"/>`;
  return parte(0, caja(x + 0.35, y + 0.35, z, 1.1, 1.1, 0.35, GRIS)) +
    parte(1, aro(1) + `<circle cx="${cx}" cy="${cy}" r="26" style="fill:${aguada(CIAN, 55)}"/>` + elipse(26, 9) + elipse(9, 26) + aro(0));
}

// alto: hasta dónde llega el objeto; pasos: separación de su última pieza.
const OBJETOS = {
  agenda: { dibuja: agenda, alto: 0.6, pasos: 2 },
  bambu: { dibuja: bambu, alto: 3.1, pasos: 1.4 },
  claqueta: { dibuja: claqueta, alto: 1.7, pasos: 1 },
  atalaya: { dibuja: atalaya, alto: 3.1, pasos: 3 },
  esfera: { dibuja: esfera, alto: 2.2, pasos: 1 },
};
export const NOMBRES_OBJETOS = Object.keys(OBJETOS);
const SEP = 13; // Igual que --sep en global.css

function sabana(x, y, z) {
  const q = (a, b, c) => [x + a, y + b, z + c];
  const pliegue = (a, b) => linea(a, b, 'fina');
  return `<g class="sabana">` +
    cara([q(0, 1.9, 0), q(0.5, 2, 0.12), q(1, 1.9, 0), q(1.5, 2, 0.1), q(1.9, 1.9, 0), q(1.35, 1.35, 2.1), q(0.45, 1.35, 2.1)]) +
    cara([q(1.9, 1.9, 0), q(2, 1.4, 0.12), q(1.9, 0.9, 0), q(2, 0.4, 0.1), q(1.9, 0, 0), q(1.35, 0.45, 2.1), q(1.35, 1.35, 2.1)], GRIS, 22) +
    cara([q(0.45, 0.45, 2.1), q(1.35, 0.45, 2.1), q(1.35, 1.35, 2.1), q(0.45, 1.35, 2.1)]) +
    pliegue(q(0.5, 2, 0.12), q(0.7, 1.35, 2.1)) + pliegue(q(1, 1.9, 0), q(0.95, 1.5, 1.4)) + pliegue(q(1.5, 2, 0.1), q(1.15, 1.35, 2.1)) +
    pliegue(q(2, 1.4, 0.12), q(1.35, 1.1, 2.1)) + pliegue(q(1.9, 0.9, 0), q(1.5, 0.9, 1.4)) + pliegue(q(2, 0.4, 0.1), q(1.35, 0.65, 2.1)) + '</g>';
}

/** Dibuja un proyecto según su estado, con las convenciones de un plano. */
function pieza({ objeto, estado }, x, y, z) {
  const o = OBJETOS[objeto];
  const s = o.dibuja(x, y, z);
  if (estado === 'en-curso') {
    const [ex, ey] = P(x + 0.95, y + 0.95, z);
    const eje = `<line x1="${ex}" y1="${ey}" x2="${ex}" y2="${r1(ey - o.alto * U - o.pasos * SEP - 8)}" class="eje"/>`;
    return `<g class="obra despiece">${eje}${s}</g>`;
  }
  if (estado === 'parado') return `<g class="obra">${s}${sabana(x - 0.1, y - 0.1, z)}<g class="oculta">${s}</g></g>`;
  if (estado === 'en-mente') return `<g class="obra fantasma">${s}</g>`;
  return `<g class="obra">${s}</g>`;
}

/** Ilustración de una ficha. */
export function objeto(proyecto) {
  const suelo = [[-0.5, -0.5, 0], [2.6, -0.5, 0], [2.6, 2.6, 0], [-0.5, 2.6, 0]];
  return `<svg class="lamina" viewBox="-88 -122 176 206" aria-hidden="true" focusable="false">${cara(suelo, null, 0, 'class="suelo"')}${pieza(proyecto, 0.1, 0.1, 0)}</svg>`;
}

function panda(x, y, z) {
  const B = 'var(--blanco-obra)', N = 'var(--tinta-obra)', X = x + 2.55;
  const ojo = (a, b, h, k, c) => cara([[X, y + a, z + h], [X, y + b, z + h], [X, y + b, z + k], [X, y + a, z + k]], c);
  return `<g class="panda"><g class="respira">${caja(x, y, z, 1.7, 1.4, 1, B)}</g>` +
    caja(x + 0.1, y + 1.3, z, 0.6, 0.4, 0.35, N) + caja(x + 1.15, y - 0.02, z, 0.5, 1.44, 1.02, N) +
    caja(x + 1.7, y + 1.05, z, 0.95, 0.4, 0.28, N) + caja(x + 1.7, y - 0.05, z, 0.95, 0.35, 0.28, N) +
    caja(x + 1.5, y + 0.1, z + 0.2, 1.05, 1.2, 0.95, B) +
    caja(x + 1.75, y + 0.08, z + 1.15, 0.25, 0.32, 0.26, N) + caja(x + 1.75, y + 1, z + 1.15, 0.25, 0.32, 0.26, N) +
    ojo(0.22, 0.52, 0.6, 0.92, N) + ojo(0.88, 1.18, 0.6, 0.92, N) + ojo(0.28, 0.46, 0.72, 0.77, B) + ojo(0.94, 1.12, 0.72, 0.77, B) + ojo(0.6, 0.8, 0.45, 0.58, N) + '</g>';
}

/** Trama de sombreado. Se incluye una sola vez por página. */
export const TRAMA =
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="rayado" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-60)"><line x1="0" y1="0" x2="4" y2="0" style="stroke:var(--tinta);stroke-width:.9;opacity:.5"/></pattern></defs></svg>';

/**
 * Escena completa.
 * zonas: { estado: { texto, enlace? } }; el enlace solo existe si hay proyectos en ese estado.
 */
export function escena(proyectos, zonas) {
  const de = (e) => proyectos.filter((p) => p.estado === e);
  const zona = (estado, s) =>
    zonas[estado].enlace
      ? `<a href="#proyectos" class="zona" data-zona="${estado}" aria-label="${zonas[estado].enlace}">${s}</a>`
      : `<g>${s}</g>`;

  // Cota entre a y b con el número de proyectos. sentido: 1 sigue el eje x; -1, el eje y.
  const cota = (estado, a, b, sentido, dy = -6, en = 0.5) => {
    const [x1, y1] = P(...a), [x2, y2] = P(...b);
    const mx = r1(x1 + (x2 - x1) * en), my = r1(y1 + (y2 - y1) * en), k = sentido * 0.5;
    const punta = (x, y, s) => `<path class="punta" d="M${x} ${y}l${r1(s * 8)} ${r1(s * 8 * k * 1.155 - 2.5)}v5z"/>`;
    return `<g class="cota">${linea(a, b)}${punta(x1, y1, 1)}${punta(x2, y2, -1)}<text transform="matrix(.866 ${k} 0 1 ${mx} ${r1(my + dy)})" text-anchor="middle">${zonas[estado].texto}</text></g>`;
  };
  const muroX = (y0, y1, z0, z1, c, extra) => cara([[0, y0, z0], [0, y1, z0], [0, y1, z1], [0, y0, z1]], c, 60, extra);
  const muroY = (x0, x1, z0, z1, c, extra) => cara([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], c, 60, extra);

  // Cada proyecto con su línea de referencia y su nombre, por encima del muro.
  const rotulado = (p, x, y, z) => {
    const o = OBJETOS[p.objeto];
    const [sx, sy] = P(x + 0.95, y + 0.95, z);
    const cima = r1(sy - o.alto * U - (p.estado === 'en-curso' ? o.pasos * SEP + 8 : 4));
    const alto = r1(-6.8 * U + Math.abs(sx) * 0.577 - 26);
    const izq = sx < 0;
    return `<a href="#proyecto-${p.id}" class="rotulado" data-proyecto="${p.id}" aria-label="${p.nombre}">` +
      `<g class="llamada"><path d="M${sx} ${cima}V${alto}h${izq ? -8 : 8}"/><circle cx="${sx}" cy="${cima}" r="2.4"/><text x="${sx + (izq ? -13 : 13)}" y="${alto + 6}" text-anchor="${izq ? 'end' : 'start'}">${p.nombre}</text></g>` +
      `${pieza(p, x, y, z)}</a>`;
  };

  // Habitación
  let s = caja(-0.3, -0.3, -0.4, 14.8, 10.8, 0.4) + caja(-0.3, -0.3, 0, 0.3, 10.8, 6.8) + caja(0, -0.3, 0, 14.5, 0.3, 6.8);
  for (let i = 1; i < 11; i++) s += linea([0, i, 0], [14.5, i, 0], 'fina');
  s += muroX(0, 10.5, 0, 0.35) + muroY(0, 14.5, 0, 0.35);

  // Ventana
  s += muroY(0.9, 4.1, 3, 5.9) + muroY(1.1, 3.9, 3.2, 5.7, 'var(--cielo)');
  const [lx, ly] = P(3.1, 0, 4.9);
  s += `<circle cx="${lx}" cy="${ly}" r="12" class="astro"/>` + muroY(2.42, 2.58, 3.2, 5.7) + muroY(1.1, 3.9, 4.37, 4.53);

  // Tablero: en mente
  let tablero = muroX(2.2, 8.4, 2.4, 5.6) + muroX(2.4, 8.2, 2.6, 5.4);
  const ideas = de('en-mente');
  [[2.9, 3.3], [4.7, 3.6], [6.4, 3.1]].forEach(([y, z], i) => (tablero += muroX(y, y + 1.3, z, z + 1.5, null, ideas[i] ? '' : 'class="hueco"')));
  s += zona('en-mente', tablero + cota('en-mente', [0, 8.4, 1.8], [0, 2.2, 1.8], -1));

  // Estantería: terminados
  const hechos = de('terminado').slice(0, 3);
  let balda = '';
  [5.8, 8.6, 11.4].forEach((x, i) => { if (!hechos[i]) balda += muroY(x, x + 1.6, 4.5, 6, null, 'class="hueco"'); });
  balda += caja(5, 0, 4.1, 8.8, 1.1, 0.2);
  s += zona('terminado', balda + cota('terminado', [5, 0, 2.1], [13.8, 0, 2.1], 1, -6, 0.8));
  hechos.forEach((p, i) => (s += rotulado(p, 5.7 + i * 2.8, -0.4, 4.3)));

  // Lámpara
  s += '<g class="lampara" data-lampara>' + caja(0.9, 1.2, 0, 1.1, 1.1, 0.15) + caja(1.38, 1.68, 0.15, 0.14, 0.14, 3.6) + caja(0.95, 1.25, 3.6, 1, 1, 0.75, 'var(--pantalla)') + '</g>';

  // Banco de trabajo: en curso
  const pata = (x, y) => caja(x, y, 0, 0.35, 0.35, 1.7);
  s += zona('en-curso', pata(3.5, 2.8) + pata(13.3, 2.8) + pata(3.5, 5) + caja(3.7, 3, 0.5, 9.7, 2.1, 0.12) + pata(13.3, 5) + caja(3.3, 2.6, 1.7, 10.6, 2.95, 0.26) +
    linea([3.5, 5.4, 0], [3.5, 6.3, 0], 'fina') + linea([13.65, 5.4, 0], [13.65, 6.3, 0], 'fina') + cota('en-curso', [3.5, 6.2, 0], [13.65, 6.2, 0], 1));
  de('en-curso').slice(0, 4).forEach((p, i) => (s += rotulado(p, 3.5 + i * 2.65, 2.85, 1.96)));

  // Pedestal: parados
  s += zona('parado', caja(1, 6.4, 0, 2.4, 2.4, 0.9) + caja(0.9, 6.3, 0.9, 2.6, 2.6, 0.15) + cota('parado', [1, 9.5, 0], [3.4, 9.5, 0], 1, 18));
  if (de('parado')[0]) s += rotulado(de('parado')[0], 1.3, 6.65, 1.05);

  s += cara([[5.6, 7.1, 0], [11, 7.1, 0], [11, 10, 0], [5.6, 10, 0]]) + cara([[5.8, 7.3, 0], [10.8, 7.3, 0], [10.8, 9.8, 0], [5.8, 9.8, 0]], AZUL, 16);
  s += panda(6.9, 7.8, 0);
  return `<svg class="escena lamina" viewBox="-288 -262 676 664" role="group">${s}</svg>`;
}
