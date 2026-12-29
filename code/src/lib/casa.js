// La casa de la portada y las salas de cada estado, dibujadas con las piezas de taller.js.
// Lo más cercano al visitante (x, y mayores) se dibuja después, para que tape a lo de atrás.
import { AZUL, OBJETOS, OCRE, P, ROJO, SEP, U, VERDE, caja, cara, linea, panda, pieza, r1 } from './taller.js';

const muroX = (y0, y1, z0, z1, c, extra) => cara([[0, y0, z0], [0, y1, z0], [0, y1, z1], [0, y0, z1]], c, 60, extra);
const muroY = (x0, x1, z0, z1, c, extra) => cara([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], c, 60, extra);
const alfombra = (x, y, w, d) =>
  cara([[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]]) +
  cara([[x + 0.2, y + 0.2, 0], [x + w - 0.2, y + 0.2, 0], [x + w - 0.2, y + d - 0.2, 0], [x + 0.2, y + d - 0.2, 0]], AZUL, 16);

function mesa(x, y, w, d, h) {
  const pata = (a, b) => caja(a, b, 0, 0.18, 0.18, h);
  return pata(x + 0.1, y + 0.1) + pata(x + w - 0.28, y + 0.1) + pata(x + 0.1, y + d - 0.28) + pata(x + w - 0.28, y + d - 0.28) + caja(x, y, h, w, d, 0.15);
}

// Ventana en el muro izquierdo
function ventana(y, z, ancho, alto) {
  const Y = y + ancho, Z = z + alto, my = y + ancho / 2, mz = z + alto / 2;
  const [cx, cy] = P(0, y + ancho * 0.72, z + alto * 0.72);
  return muroX(y - 0.2, Y + 0.2, z - 0.2, Z + 0.2) + muroX(y, Y, z, Z, 'var(--cielo)') +
    `<circle cx="${cx}" cy="${cy}" r="${r1(alto * 4)}" class="astro"/>` + muroX(my - 0.07, my + 0.07, z, Z) + muroX(y, Y, mz - 0.07, mz + 0.07);
}

// Proyecto a escala e, con su esquina en x, y, z
const aEscala = (p, x, y, z, e) => `<g transform="translate(${P(x, y, z)}) scale(${e})">${pieza(p, 0, 0, 0)}</g>`;

// Idea esbozada y centrada en una hoja de papel
const esbozo = (p, centro, e) => {
  const [x, y] = P(...centro);
  return `<g transform="translate(${x} ${r1(y + (OBJETOS[p.objeto].alto * 15 - 25) * e)}) scale(${e})">${pieza(p, -0.95, -0.95, 0)}</g>`;
};

// ---------- Casa ----------

const ANCHO = 4.5, FONDO = 5, ALERO = 5, CUMBRE = 7.5;
const PLANTA = [
  ['terminado', 'en-curso', 'homelab', 'trabajo'],
  ['en-mente', 'parado', 'aprender', null],
];

// Muebles de cada habitación. x, y: su esquina del fondo. ps: sus proyectos.
const MUEBLES = {
  terminado(x, y, ps) {
    const vistos = ps.slice(0, 4), tramo = 3.8 / Math.max(3, vistos.length), e = 0.42;
    return ventana(1.7, 1.8, 1.8, 1.8) + caja(x + 0.4, y, 0, 3.8, 0.9, 0.9) + linea([x + 2.3, y + 0.9, 0], [x + 2.3, y + 0.9, 0.9]) + caja(x + 0.4, y, 2, 3.8, 0.9, 0.15) +
      vistos.map((p, i) => aEscala(p, x + 0.4 + (i + 0.5) * tramo - 0.95 * e, y + 0.05, 2.15, e)).join('');
  },
  'en-curso'(x, y, ps) {
    const vistos = ps.slice(0, 3), tramo = 3.5 / Math.max(1, vistos.length), e = Math.min(0.75, tramo / 2.2);
    return mesa(x + 0.5, y + 0.8, 3.5, 1.9, 1) + vistos.map((p, i) => aEscala(p, x + 0.5 + (i + 0.5) * tramo - 0.95 * e, y + 1.75 - 0.95 * e, 1.15, e)).join('');
  },
  homelab(x, y) {
    return caja(x + 0.9, y + 0.8, 0, 2.6, 1.8, 1) + linea([x + 0.9, y + 2.6, 0.5], [x + 3.5, y + 2.6, 0.5]) +
      pieza({ objeto: 'portatil', estado: 'terminado' }, x + 1.15, y + 0.95, 1);
  },
  // En la pared, el mismo esquema del proceso que explica la página
  trabajo(x, y) {
    const paso = (a, z, c) => muroY(x + a - 0.16, x + a + 0.16, z - 0.16, z + 0.16, c);
    const tramo = (a, za, b, zb) => linea([x + a, 0, za], [x + b, 0, zb]);
    return muroY(x + 0.6, x + 3.8, 2.1, 4) + tramo(1, 3.5, 2.6, 3.5) + tramo(2.6, 3.5, 2.6, 2.6) + tramo(2.6, 2.6, 3.4, 2.6) + tramo(3.4, 2.6, 3.4, 3.5) +
      paso(1, 3.5, 'var(--tinta-obra)') + paso(1.8, 3.5, 'var(--tinta-obra)') + paso(2.6, 2.6) + paso(3.4, 3.5, 'var(--tinta-obra)') +
      mesa(x + 0.7, y + 1, 3, 1.7, 1) + cara([[x + 1.2, y + 1.3, 1.15], [x + 2.9, y + 1.3, 1.15], [x + 2.9, y + 2.4, 1.15], [x + 1.2, y + 2.4, 1.15]], AZUL, 30) +
      caja(x + 3.1, y + 1.4, 1.15, 0.12, 0.9, 0.1, OCRE);
  },
  'en-mente'(x, y, ps) {
    let s = muroX(y + 0.4, y + 4.4, 1.3, 4);
    for (let i = 0; i < 6; i++) {
      const a = y + 0.6 + (i % 3) * 1.25, z = i < 3 ? 2.75 : 1.5;
      s += muroX(a, a + 1.1, z, z + 1.05, null, ps[i] ? '' : 'class="hueco"') + (ps[i] ? esbozo(ps[i], [0, a + 0.55, z + 0.5], 0.2) : '');
    }
    return s + caja(x + 1.8, y + 1.5, 0, 1.4, 1.4, 0.5);
  },
  parado(x, y, ps) {
    const vistos = ps.slice(0, 3), tramo = 3.7 / Math.max(1, vistos.length), e = 0.55;
    return caja(x + 0.4, y + 1.9, 0, 3.7, 1.6, 0.5) + vistos.map((p, i) => aEscala(p, x + 0.4 + (i + 0.5) * tramo - 0.95 * e, y + 2.7 - 0.95 * e, 0.5, e)).join('');
  },
  // Una pila de libros y un brote
  aprender(x, y) {
    const hoja = (dx, dy) => cara([[x + 3.4, y + 2.6, 1.1], [x + 3.4 + dx * 0.4 + dy * 0.15, y + 2.6 + dy * 0.4 - dx * 0.15, 1.45], [x + 3.4 + dx, y + 2.6 + dy, 1.35], [x + 3.4 + dx * 0.5, y + 2.6 + dy * 0.5, 1.1]], VERDE, 80);
    return caja(x + 0.8, y + 1.9, 0, 1.7, 1.3, 0.3, AZUL) + caja(x + 0.95, y + 2, 0.3, 1.5, 1.15, 0.25, ROJO) + caja(x + 0.85, y + 1.95, 0.55, 1.6, 1.2, 0.3, OCRE) +
      caja(x + 3, y + 2.2, 0, 0.8, 0.8, 0.55, ROJO) + caja(x + 3.35, y + 2.55, 0.55, 0.1, 0.1, 0.6, VERDE) + hoja(0.7, 0) + hoja(0, 0.7);
  },
};

/**
 * Casa de la portada, abierta y sin tejado.
 * habitaciones: { clave: { texto, enlace } }
 */
export function casa(proyectos, habitaciones, titulo) {
  const W = ANCHO * 4, D = FONDO * 2;
  const alto = (x) => ALERO + (CUMBRE - ALERO) * (1 - Math.abs(x - W / 2) / (W / 2));

  let s = caja(-0.3, -0.3, -0.4, W + 0.3, D + 0.3, 0.4) + caja(-0.3, -0.3, 0, 0.3, D + 0.3, ALERO);
  // Chimenea y muro del fondo, acabado en punta
  s += caja(12.6, -0.9, 5, 1, 0.6, 2.9) + caja(12.5, -1, 7.9, 1.2, 0.8, 0.2);
  s += cara([[0, 0, 0], [W, 0, 0], [W, 0, ALERO], [W / 2, 0, CUMBRE], [0, 0, ALERO]]) + cara([[W, -0.3, 0], [W, 0, 0], [W, 0, ALERO], [W, -0.3, ALERO]]);
  for (const [a, b] of [[0, W / 2], [W / 2, W]]) s += cara([[a, -0.3, alto(a)], [b, -0.3, alto(b)], [b, 0, alto(b)], [a, 0, alto(a)]]);
  s += muroY(8.4, 9.6, 5.1, 6.3, 'var(--cielo)') + muroY(8.94, 9.06, 5.1, 6.3) + muroY(8.4, 9.6, 5.64, 5.76);

  PLANTA.forEach((fila, f) => fila.forEach((clave, c) => {
    const x = c * ANCHO, y = f * FONDO;
    // Tabiques bajos, con un hueco de paso
    const tabiques = (c ? caja(x - 0.15, y, 0, 0.15, 3, 0.3) : '') + (f ? caja(x, y - 0.15, 0, 3, 0.15, 0.3) : '');
    const piso = cara([[x, y, 0], [x + ANCHO, y, 0], [x + ANCHO, y + FONDO, 0], [x, y + FONDO, 0]], null, 0, 'class="piso"');
    if (!clave) {
      s += piso + tabiques + alfombra(x + 0.5, y + 1.3, 3.6, 2.6) + panda(x + 0.9, y + 1.9, 0);
      return;
    }
    const { texto, enlace } = habitaciones[clave];
    const [tx, ty] = P(x + ANCHO / 2, y + 4.4, 0);
    s += `<a href="${enlace}" class="cuarto" aria-label="${texto}">${piso}${tabiques}${MUEBLES[clave](x, y, proyectos.filter((p) => p.estado === clave))}` +
      `<text transform="matrix(.866 .5 0 1 ${tx} ${ty})" text-anchor="middle">${texto}</text></a>`;
  }));
  return `<svg class="escena lamina" viewBox="-285 -180 775 620" role="group" aria-label="${titulo}">${s}</svg>`;
}

// ---------- Salas ----------

const LARGO = 14.5, MURO = 6.8;

// Proyecto con su línea de referencia y su nombre, por encima del muro. e: escala del objeto.
function rotulado(p, x, y, z, e = 1) {
  const o = OBJETOS[p.objeto];
  const [sx, sy] = P(x + 0.95 * e, y + 0.95 * e, z);
  const cima = r1(sy - o.alto * U * e - (p.estado === 'en-curso' ? (o.pasos * SEP + 8) * e : 4));
  const alto = r1(-MURO * U + Math.abs(sx) * 0.577 - 26);
  const izq = sx < 0;
  return `<a href="#proyecto-${p.id}" class="rotulado" data-proyecto="${p.id}" aria-label="${p.nombre}">` +
    `<g class="llamada"><path d="M${sx} ${cima}V${alto}h${izq ? -8 : 8}"/><circle cx="${sx}" cy="${cima}" r="2.4"/><text x="${sx + (izq ? -13 : 13)}" y="${alto + 6}" text-anchor="${izq ? 'end' : 'start'}">${p.nombre}</text></g>` +
    aEscala(p, x, y, z, e) + '</a>';
}

// Reparte los proyectos a lo largo de un mueble y los reduce si no caben. y: centro del mueble.
function repartir(ps, x, largo, y, z) {
  const tramo = largo / Math.max(1, ps.length), e = Math.min(1, r1((tramo / 2.3) * 10) / 10);
  return ps.map((p, i) => rotulado(p, x + (i + 0.5) * tramo - 0.95 * e, y - 0.95 * e, z, e)).join('');
}

// Cada sala muestra como máximo seis proyectos; la lista de debajo los tiene todos.
const SALAS = {
  // Estantería
  terminado: (ps) => {
    const puertas = [4, 7.2, 10.4].map((x) => linea([x, 1.4, 0], [x, 1.4, 1.2])).join('');
    return caja(0.8, 0, 0, 12.8, 1.4, 1.2) + puertas + caja(0.8, 0, 3, 12.8, 1.5, 0.2) + repartir(ps, 0.8, 12.8, 0.8, 3.2) + alfombra(4, 3.2, 6.5, 2.8);
  },
  // Banco de trabajo, con su lámpara
  'en-curso': (ps) => {
    const pata = (x, y) => caja(x, y, 0, 0.35, 0.35, 1.7);
    return caja(0.9, 1.2, 0, 1.1, 1.1, 0.15) + caja(1.38, 1.68, 0.15, 0.14, 0.14, 3.6) + caja(0.95, 1.25, 3.6, 1, 1, 0.75, 'var(--pantalla)') +
      pata(3.5, 2.8) + pata(13.3, 2.8) + pata(3.5, 5) + caja(3.7, 3, 0.5, 9.7, 2.1, 0.12) + pata(13.3, 5) + caja(3.3, 2.6, 1.7, 10.6, 2.95, 0.26) +
      repartir(ps, 3.5, 10.2, 4, 1.96);
  },
  // Pedestal
  parado: (ps) => caja(1.3, 2.7, 0, 11.8, 2.6, 0.9) + caja(1.2, 2.6, 0.9, 12, 2.8, 0.15) + repartir(ps, 1.2, 12, 4, 1.05),
  // Tablero: cada idea, esbozada en su hoja
  'en-mente': (ps) => {
    let s = muroY(1.1, 12.9, 1.1, 6.2) + muroY(1.3, 12.7, 1.3, 6);
    for (let i = 0; i < 6; i++) {
      const x = 1.6 + (i % 3) * 3.8, z = i < 3 ? 3.75 : 1.5, p = ps[i];
      s += p
        ? `<a href="#proyecto-${p.id}" class="boceto" data-proyecto="${p.id}" aria-label="${p.nombre}"><title>${p.nombre}</title>${muroY(x, x + 3.2, z, z + 2)}${esbozo(p, [x + 1.6, 0, z + 1], 0.46)}</a>`
        : muroY(x, x + 3.2, z, z + 2, null, 'class="hueco"');
    }
    const hoja = (x, y) => cara([[x, y, 0.95], [x + 1.1, y, 0.95], [x + 1.1, y + 1.4, 0.95], [x, y + 1.4, 0.95]], 'var(--blanco-obra)');
    return s + mesa(4.5, 3, 5, 2.2, 0.8) + hoja(5.2, 3.4) + hoja(6.7, 3.5) + caja(8.3, 3.6, 0.95, 0.12, 1, 0.1, OCRE);
  },
};

/** Sala de un estado, con sus proyectos. */
export function sala(estado, proyectos, titulo) {
  const D = 7;
  let s = caja(-0.3, -0.3, -0.4, LARGO + 0.3, D + 0.3, 0.4) + caja(-0.3, -0.3, 0, 0.3, D + 0.3, MURO) + caja(0, -0.3, 0, LARGO, 0.3, MURO);
  for (let i = 1; i < D; i++) s += linea([0, i, 0], [LARGO, i, 0], 'fina');
  s += muroX(0, D, 0, 0.35) + muroY(0, LARGO, 0, 0.35) + ventana(2.6, 2.6, 2.8, 2.6);
  return `<svg class="escena lamina" viewBox="-205 -262 665 602" role="group" aria-label="${titulo}">${s}${SALAS[estado](proyectos.slice(0, 6))}</svg>`;
}
