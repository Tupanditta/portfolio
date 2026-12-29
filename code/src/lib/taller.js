// Piezas isométricas del taller. Devuelven SVG como texto y las comparten la casa, las salas y las fichas.
// Ejes: x hacia abajo a la derecha, y hacia abajo a la izquierda, z hacia arriba.
// Los colores del papel y la tinta salen de global.css; solo los proyectos llevan aguada de color.
export const U = 30;
export const r1 = (n) => Math.round(n * 10) / 10;
export const P = (x, y, z) => [r1((x - y) * 0.866 * U), r1(((x + y) * 0.5 - z) * U)];

// Sin color, la cara es papel. Un color var(--...) se usa tal cual; el resto, como aguada.
const aguada = (c, p) => (!c ? 'var(--hoja)' : c.startsWith('var') ? c : `color-mix(in oklab, ${c} ${p}%, var(--hoja))`);
const puntos = (pts) => pts.map((p) => P(...p).join()).join(' ');
export const cara = (pts, c, p = 60, extra = '') => `<polygon points="${puntos(pts)}" style="fill:${aguada(c, p)}" ${extra}/>`;
export const linea = (a, b, clase = '') => {
  const [x1, y1] = P(...a), [x2, y2] = P(...b);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${clase}"/>`;
};

export function caja(x, y, z, w, d, h, c) {
  const X = x + w, Y = y + d, Z = z + h;
  const sombra = [[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]];
  return (
    cara([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], c, 62) +
    cara(sombra, c, 82) +
    (c && !c.startsWith('var') ? `<polygon points="${puntos(sombra)}" class="rayado"/>` : '') +
    cara([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], c, 34)
  );
}

// Disco con grosor g: tumbado (plano 'z') o de pie, mirando al frente (plano 'y').
function disco(x, y, z, r, g, c, plano = 'z') {
  const punto = (t, k) => {
    const a = r * Math.cos((t * Math.PI) / 180), b = r * Math.sin((t * Math.PI) / 180);
    return plano === 'z' ? [x + a, y + b, z + k] : [x + a, y + k, z + b];
  };
  const arco = (de, a, k) => Array.from({ length: Math.round((a - de) / 15) + 1 }, (_, i) => punto(de + i * 15, k));
  return cara([...arco(-45, 135, 0), ...arco(-45, 135, g).reverse()], c, 82) + cara(arco(0, 345, g), c, 45);
}

// Una pieza del despiece: k indica cuántos pasos se separa del conjunto.
const parte = (k, s) => `<g class="parte" style="--k:${k}">${s}</g>`;

export const AZUL = '#3b6fb0', OCRE = '#dca23a', VERDE = '#4f8f5f', ROJO = '#c44a38';
const MALVA = '#7d74a8', GRIS = '#7c8798', CIAN = '#3f9cc4';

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

function microfono(x, y, z) {
  const [cx, cy] = P(x + 0.9, y + 0.9, z);
  const T = 'var(--tinta-obra)', gris = aguada(GRIS, 45), azul = aguada(CIAN, 60);
  const R = 19, bajo = cy - 22, alto = cy - 50;
  const trazo = (d, fill, extra = '') => `<path d="${d}" style="fill:${fill}" ${extra}/>`;
  const arco = (h) => trazo(`M${cx - R} ${r1(h)}a${R} 11 0 0 0 ${2 * R} 0`, 'none');
  const pie = trazo(`M${cx - 30} ${cy - 6}v6a30 17 0 0 0 60 0v-6z`, aguada(GRIS, 80)) + `<ellipse cx="${cx}" cy="${cy - 6}" rx="30" ry="17" style="fill:${gris}"/>`;
  const soporte = trazo(`M${cx - 3} ${cy - 6}v-14h6v14a3 1.7 0 0 1 -6 0z`, T) + trazo(`M${cx - 25} ${alto + 12}v14a25 16 0 0 0 50 0v-14`, 'none', 'class="gruesa"');
  const capsula = trazo(`M${cx - R} ${alto}a${R} 18 0 0 1 ${2 * R} 0V${bajo}a${R} 11 0 0 1 ${-2 * R} 0z`, azul) +
    trazo(`M${cx} ${alto - 18}a${R} 18 0 0 1 ${R} 18V${bajo}a${R} 11 0 0 1 ${-R} 11z`, 'url(#rayado)', 'class="rayado"') +
    [-3, 4, 24].map((d) => arco(alto + d)).join('') +
    trazo(`M${cx - R} ${alto + 11}a${R} 11 0 0 0 ${2 * R} 0v8a${R} 11 0 0 1 ${-2 * R} 0z`, T);
  return parte(0, pie + soporte) + parte(1, capsula);
}

function pegatina(x, y, z) {
  const Y = y + 1.1, cx = x + 0.95, cz = z + 1.22, B = 'var(--blanco-obra)', T = 'var(--tinta-obra)';
  const frente = (a, b, h, k, c) => cara([[cx + a, Y, cz + h], [cx + b, Y, cz + h], [cx + b, Y, cz + k], [cx + a, Y, cz + k]], c);
  const onda = (r) => {
    const pts = [-45, -22, 0, 22, 45].map((t) => [cx + 0.1 + r * Math.cos((t * Math.PI) / 180), Y, cz + r * Math.sin((t * Math.PI) / 180)]);
    return `<polyline points="${puntos(pts)}" style="fill:none" class="gruesa"/>`;
  };
  return parte(0, caja(x + 0.4, y + 0.6, z, 1.1, 0.8, 0.3, GRIS)) +
    parte(1, disco(cx, y + 0.95, cz, 0.95, 0.15, CIAN, 'y') + frente(-0.55, 0.05, -0.55, 0.55, T) + frente(-0.47, -0.03, -0.38, 0.42, B) + onda(0.25) + onda(0.45) + onda(0.65));
}

function grabadora(x, y, z) {
  const T = 'var(--tinta-obra)', t = z + 0.45;
  const interruptor = caja(x + 1.05, y + 0.45, t, 0.5, 1, 0.08, T) + caja(x + 1.12, y + 0.52, t + 0.08, 0.36, 0.42, 0.2, ROJO);
  const micro = disco(x + 0.6, y + 0.6, t, 0.07, 0.75, T) + disco(x + 0.6, y + 0.6, t + 0.75, 0.32, 0.4, GRIS) + disco(x + 0.6, y + 0.6, t + 1.15, 0.32, 0.4, CIAN);
  return parte(0, caja(x + 0.1, y + 0.1, z, 1.6, 1.6, 0.45, GRIS)) + parte(1, micro + disco(x + 0.55, y + 1.35, t, 0.2, 0.1, OCRE) + interruptor);
}

function teclado(x, y, z) {
  const t = z + 0.3;
  let teclas = '';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) teclas += caja(x + 0.62 + i * 0.36, y + 0.25 + j * 0.46, t, 0.27, 0.37, 0.15, [AZUL, VERDE, OCRE, ROJO][i]);
  const pantalla = cara([[x + 0.12, y + 0.8, t], [x + 0.48, y + 0.8, t], [x + 0.48, y + 1.55, t], [x + 0.12, y + 1.55, t]], 'var(--tinta-obra)');
  return parte(0, caja(x, y + 0.1, z, 2.1, 1.6, 0.3, GRIS) + pantalla) + parte(1, disco(x + 0.3, y + 0.42, t, 0.2, 0.28, MALVA) + teclas);
}

function radio(x, y, z) {
  const Y = y + 1.35, T = 'var(--tinta-obra)', Z = z + 1.3;
  const dial = [[x + 1.15, Y, z + 0.8], [x + 1.88, Y, z + 0.8], [x + 1.88, Y, z + 1.1], [x + 1.15, Y, z + 1.1]];
  const rejilla = [0.3, 0.46, 0.62, 0.78, 0.94, 1.1].map((h) => linea([x + 0.15, Y, z + h], [x + 0.95, Y, z + h])).join('');
  const cuerpo = caja(x, y + 0.55, z + 0.1, 2, 0.8, 1.2, VERDE) + rejilla + cara(dial, OCRE, 70) + linea([x + 1.6, Y, z + 0.8], [x + 1.6, Y, z + 1.1]) +
    disco(x + 1.32, Y, z + 0.45, 0.16, 0.1, T, 'y') + disco(x + 1.72, Y, z + 0.45, 0.16, 0.1, T, 'y');
  const mandos = linea([x + 0.2, y + 0.65, Z], [x + 1.3, y + 0.65, Z + 1]) + [0.7, 1.05, 1.4].map((a) => caja(x + a, y + 0.85, Z, 0.24, 0.24, 0.1, ROJO)).join('');
  return parte(0, caja(x + 0.15, y + 0.65, z, 1.7, 0.6, 0.1, T) + cuerpo) + parte(1, mandos);
}

function archivador(x, y, z) {
  const lamina = (a, h, c) => cara([[x + a, y + 0.2, z + 0.1], [x + a, y + 1.5, z + 0.1], [x + a, y + 1.5, z + h], [x + a, y + 0.2, z + h]], c, 75);
  const foto = (a, h, c) => lamina(a, h, 'var(--blanco-obra)') +
    cara([[x + a, y + 0.32, z + 0.5], [x + a, y + 1.38, z + 0.5], [x + a, y + 1.38, z + h - 0.12], [x + a, y + 0.32, z + h - 0.12]], c, 70);
  const fondo = caja(x, y + 0.1, z, 0.1, 1.5, 0.9, OCRE) + caja(x, y + 0.1, z, 2, 0.1, 0.9, OCRE);
  const fotos = foto(0.4, 1.75, CIAN) + lamina(0.7, 1.1, OCRE) + foto(1, 1.55, VERDE) + lamina(1.3, 1.1, OCRE) + foto(1.6, 1.4, ROJO);
  const frente = caja(x, y + 1.5, z, 2, 0.1, 0.9, OCRE) + caja(x + 1.9, y + 0.1, z, 0.1, 1.5, 0.9, OCRE);
  return parte(0, fondo) + parte(1, fotos) + parte(0, frente);
}

function platos(x, y, z) {
  const c = [x + 0.95, y + 0.95];
  const plato = (h, color) => disco(...c, h, 0.38, 0.14, color) + disco(...c, h + 0.14, 0.7, 0.12, color);
  const pila = [AZUL, OCRE, VERDE, ROJO].map((color, i) => plato(z + i * 0.26, color)).join('');
  return parte(0, pila) + parte(1, plato(z + 1.04, CIAN) + disco(...c, z + 1.3, 0.45, 0, CIAN));
}

function portatil(x, y, z) {
  const T = 'var(--tinta-obra)', B = 'var(--blanco-obra)', Y = y + 0.1, t = z + 0.16, F = y + 1.5;
  const tapa = (a, b, c, d, color) => cara([[x + a, y + c, t], [x + b, y + c, t], [x + b, y + d, t], [x + a, y + d, t]], color, 85);
  const renglon = (a, b, h, c) => cara([[x + a, Y, z + h], [x + b, Y, z + h], [x + b, Y, z + h + 0.09], [x + a, Y, z + h + 0.09]], c, 85, 'stroke="none"');
  const luz = (a, c) => cara([[x + a, F, z + 0.04], [x + a + 0.16, F, z + 0.04], [x + a + 0.16, F, z + 0.12], [x + a, F, z + 0.12]], c, 95);
  const base = caja(x, y, z, 2.1, 1.5, 0.16, GRIS) + tapa(0.15, 1.95, 0.3, 0.9, T) + tapa(0.75, 1.35, 1.02, 1.36, B) + luz(1.4, VERDE) + luz(1.64, VERDE) + luz(1.88, OCRE);
  const pantalla = caja(x, y, t, 2.1, 0.1, 1.35, GRIS) + cara([[x + 0.1, Y, t + 0.1], [x + 2, Y, t + 0.1], [x + 2, Y, t + 1.25], [x + 0.1, Y, t + 1.25]], T) +
    renglon(0.25, 0.4, 1.2, VERDE) + renglon(0.5, 1.3, 1.2, B) + renglon(0.5, 1.7, 0.98, CIAN) + renglon(0.5, 1.1, 0.76, CIAN) + renglon(0.25, 0.4, 0.5, VERDE) + renglon(0.5, 0.65, 0.5, B);
  return parte(0, base) + parte(1, pantalla);
}

function router(x, y, z) {
  const T = 'var(--tinta-obra)', F = y + 1.55, t = z + 0.5;
  const luz = (a, c) => cara([[x + a, F, z + 0.24], [x + a + 0.14, F, z + 0.24], [x + a + 0.14, F, z + 0.36], [x + a, F, z + 0.36]], c, 95);
  const rejilla = [0.75, 0.93, 1.11, 1.29].map((b) => linea([x + 0.35, y + b, t], [x + 1.65, y + b, t])).join('');
  const cuerpo = [0.1, 1.65].map((a) => caja(x + a, y + 1.25, z, 0.25, 0.25, 0.1, T)).join('') + caja(x, y + 0.45, z + 0.1, 2, 1.1, 0.4, AZUL) + rejilla +
    [0.2, 0.45, 0.7].map((a) => luz(a, VERDE)).join('') + luz(0.95, OCRE);
  const antenas = [0.12, 0.92, 1.72].map((a) => caja(x + a, y + 0.5, t, 0.16, 0.16, 0.18, T) + caja(x + a + 0.03, y + 0.53, t + 0.18, 0.1, 0.1, 1.3, T)).join('');
  return parte(0, cuerpo) + parte(1, antenas);
}

// alto: hasta dónde llega el objeto; pasos: separación de su última pieza.
export const OBJETOS = {
  agenda: { dibuja: agenda, alto: 0.6, pasos: 2 },
  bambu: { dibuja: bambu, alto: 3.1, pasos: 1.4 },
  claqueta: { dibuja: claqueta, alto: 1.7, pasos: 1 },
  atalaya: { dibuja: atalaya, alto: 3.1, pasos: 3 },
  microfono: { dibuja: microfono, alto: 2.4, pasos: 1 },
  pegatina: { dibuja: pegatina, alto: 2.3, pasos: 1 },
  grabadora: { dibuja: grabadora, alto: 2.3, pasos: 1 },
  teclado: { dibuja: teclado, alto: 0.8, pasos: 1 },
  radio: { dibuja: radio, alto: 2.1, pasos: 1 },
  archivador: { dibuja: archivador, alto: 1.9, pasos: 1 },
  platos: { dibuja: platos, alto: 1.3, pasos: 1 },
  portatil: { dibuja: portatil, alto: 1.5, pasos: 1 },
  router: { dibuja: router, alto: 2, pasos: 1 },
};
export const NOMBRES_OBJETOS = Object.keys(OBJETOS);
export const SEP = 13; // Igual que --sep en global.css

// Funda translúcida: protege el proyecto parado y deja ver qué es.
function funda(x, y, z, A) {
  const q = (a, b, c) => [x + a, y + b, z + c];
  const pliegue = (a, b) => linea(a, b, 'fina');
  return `<g class="funda">` +
    cara([q(0, 1.9, 0), q(0.5, 2, 0.12), q(1, 1.9, 0), q(1.5, 2, 0.1), q(1.9, 1.9, 0), q(1.4, 1.4, A), q(0.4, 1.4, A)]) +
    cara([q(1.9, 1.9, 0), q(2, 1.4, 0.12), q(1.9, 0.9, 0), q(2, 0.4, 0.1), q(1.9, 0, 0), q(1.4, 0.4, A), q(1.4, 1.4, A)], GRIS, 22) +
    cara([q(0.4, 0.4, A), q(1.4, 0.4, A), q(1.4, 1.4, A), q(0.4, 1.4, A)]) +
    pliegue(q(0.5, 2, 0.12), q(0.6, 1.8, 0.8)) + pliegue(q(1.5, 2, 0.1), q(1.35, 1.8, 0.8)) + pliegue(q(2, 1.4, 0.12), q(1.8, 1.3, 0.8)) + pliegue(q(2, 0.4, 0.1), q(1.8, 0.5, 0.8)) + '</g>';
}

/** Dibuja un proyecto según su estado, con las convenciones de un plano. */
export function pieza({ objeto, estado }, x, y, z) {
  const o = OBJETOS[objeto];
  const s = o.dibuja(x, y, z);
  if (estado === 'en-curso') {
    const [ex, ey] = P(x + 0.95, y + 0.95, z);
    const eje = `<line x1="${ex}" y1="${ey}" x2="${ex}" y2="${r1(ey - o.alto * U - o.pasos * SEP - 8)}" class="eje"/>`;
    return `<g class="obra despiece">${eje}${s}</g>`;
  }
  if (estado === 'parado') return `<g class="obra">${s}${funda(x - 0.1, y - 0.1, z, Math.max(2.3, o.alto + 0.2))}</g>`;
  if (estado === 'en-mente') return `<g class="obra fantasma">${s}</g>`;
  return `<g class="obra">${s}</g>`;
}

/** Ilustración de una ficha. */
export function objeto(proyecto) {
  const suelo = [[-0.5, -0.5, 0], [2.6, -0.5, 0], [2.6, 2.6, 0], [-0.5, 2.6, 0]];
  return `<svg class="lamina" viewBox="-88 -122 176 206" aria-hidden="true" focusable="false">${cara(suelo, null, 0, 'class="suelo"')}${pieza(proyecto, 0.1, 0.1, 0)}</svg>`;
}

export function panda(x, y, z) {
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
