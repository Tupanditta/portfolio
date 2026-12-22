# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Principal:** profesores y compañeros del propietario, estudiante de Ingeniería Informática. Quieren entender qué ha construido y en qué punto está cada proyecto.
- **Secundario:** cualquier visitante, sin necesidad de conocimientos técnicos.
- **Mantenimiento:** el propietario añade y actualiza los proyectos.

## Product Purpose

Portfolio personal que resume todos los proyectos del propietario, estén terminados o no. Funciona bien si quien lo visita entiende en qué consiste cada proyecto, en qué estado está y dónde verlo si está publicado.

## Positioning

Muestra también lo que está a medias, parado o solo pensado, y dice con claridad qué está hecho y qué falta.

## Operating Context

- La información sale de una ficha por proyecto (`fichas/`), revisada por el propietario.
- Cada proyecto se publica desde un archivo Markdown en `code/src/content/proyectos/`.
- La especificación vigente está en `especificacion/`.

## Capabilities and Constraints

- Una sola página, en español e inglés, con filtros por estado, detalle de cada proyecto y modo claro y oscuro.
- Estados: Terminado, En curso, Parado, En mente. Cada proyecto tiene uno solo.
- Astro, salida estática y GitHub Pages. Sin base de datos ni inicio de sesión.
- No se muestra código ni capturas de los proyectos.
- Se muestran tecnologías, fechas y el motivo de parada cuando el propietario lo indica.
- Un dato sin confirmar no se publica. Solo hay enlace si el proyecto está publicado con GitHub Pages.
- La escena 3D del taller, con Three.js, sigue siendo un compromiso para la fase 2.
- Se muestran la carrera y el curso (Ingeniería Informática, segundo), sin nombrar la universidad.
- **Por definir:** motivo de parada y fecha de inicio de Jarvis.

## Brand Commitments

- Nombre real y alias del propietario (Tupanditta), los dos visibles.
- Título: "Mi Portfolio" / "My Portfolio".
- Frase de presentación escrita por el propietario: "Soy estudiante de Ingeniería Informática y estos son mis primeros pasos".
- El panda, como símbolo propio ligado al alias.
- La idea del taller: los proyectos son objetos y su estado se ve en ellos.
- Forma de trabajar del propietario: investiga, especifica y revisa; la IA implementa bajo su control.
- Criterio propio: no busca la mejor aplicación, sino la mejor aplicación de lo descrito por el propietario. La IA ayuda a pulir su idea y no inventa nada.
- Estructura base de todos sus proyectos: `code` y `especificacion` (requisitos, casos de uso, reglas de negocio, restricciones, design y stitch).
- En la carrera ha aprendido la base de Python y C++; con la ingeniería del software y la IA desarrolla proyectos con otras tecnologías.
- El propietario pide un estilo más formal que el del primer prototipo, y más personalización.

## Evidence on Hand

- Cinco proyectos reales: Atalaya, CineTrack, Memory y PandaZOO (en curso), y Jarvis (parado).
- PandaZOO es el único con enlace publicado.
- Ilustraciones isométricas propias en `code/src/lib/taller.js`.
- No hay proyectos terminados ni en mente, capturas, testimonios, cifras de uso ni premios. No se deben inventar.

## Product Principles

1. Los proyectos y su estado real van antes que la decoración.
2. Decir la verdad sobre lo que falta, sin exagerar lo hecho.
3. Se entiende sin saber de informática.
4. Lo personal sale de datos y símbolos del propietario, no de adornos genéricos.
5. Añadir un proyecto exige editar un solo archivo.

## Accessibility & Inclusion

Definido en `especificacion/requisitos.md`: contraste mínimo de 4,5:1, uso completo con teclado, sin animaciones con movimiento reducido y pantallas desde 320 px.
