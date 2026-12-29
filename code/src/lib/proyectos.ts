import { getCollection } from 'astro:content';
import type { Idioma } from './textos';

/** Proyectos con sus textos en un idioma, del más reciente al más antiguo. */
export const cargarProyectos = async (idioma: Idioma) =>
  (await getCollection('proyectos'))
    .map(({ id, data }) => ({ id, ...data, texto: data[idioma] }))
    .sort((a, b) => (b.inicio ?? '').localeCompare(a.inicio ?? '') || a.nombre.localeCompare(b.nombre));
