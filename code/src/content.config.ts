import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { NOMBRES_OBJETOS } from './lib/taller.js';

const mes = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Usa el formato AAAA-MM, entre comillas');

// Un dato sin confirmar no se publica (RN-03).
const texto = z.string().min(1).refine((t) => !/\[(por confirmar|por definir)\]/i.test(t), 'Queda un dato por confirmar');

const textos = z.object({
  frase: texto,
  base: texto,
  idea: texto,
  destacados: z.array(texto).min(1).max(5),
  hecho: texto.optional(),
  falta: texto.optional(),
  motivo_parada: texto.optional(),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/proyectos' }),
  schema: z
    .object({
      nombre: texto,
      estado: z.enum(['terminado', 'en-curso', 'parado', 'en-mente']),
      objeto: z.enum(NOMBRES_OBJETOS as [string, ...string[]]),
      enlace: z.string().regex(/^https:\/\/[\w-]+\.github\.io\//, 'Solo enlaces de GitHub Pages').optional(),
      inicio: mes.optional(),
      fin: mes.optional(),
      tecnologias: z.array(texto).max(6).default([]),
      es: textos,
      en: textos,
    })
    .refine((p) => p.estado === 'parado' || (!p.es.motivo_parada && !p.en.motivo_parada), 'Solo un proyecto parado puede tener motivo de parada'),
});

// El homelab no es un proyecto: no tiene un estado, sino partes que avanzan.
const apartado = z.array(z.object({ titulo: texto, texto: texto.optional() }));
const textosHomelab = z.object({
  titulo: texto,
  frase: texto,
  intro: z.array(texto).min(1),
  funciona: apartado,
  ahora: apartado,
  despues: apartado,
  aprendo: apartado,
});

const homelab = defineCollection({
  loader: glob({ pattern: 'homelab.md', base: './src/content' }),
  schema: z.object({ inicio: mes, actualizado: mes, tecnologias: z.array(texto), es: textosHomelab, en: textosHomelab }),
});

// Conceptos por aprender e ideas que aún no son proyectos.
const intereses = z.array(z.object({ titulo: texto, texto, practica: texto.optional() }));
const textosAprender = z.object({ titulo: texto, frase: texto, conceptos: intereses, ideas: intereses });

const aprender = defineCollection({
  loader: glob({ pattern: 'aprender.md', base: './src/content' }),
  schema: z.object({ es: textosAprender, en: textosAprender }),
});

export const collections = { proyectos, homelab, aprender };
