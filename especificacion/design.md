# Diseño técnico

Este documento fija los lenguajes, herramientas, métodos y protocolos con los que se implementa lo especificado en `especificacion/`. No contiene código. Si una decisión de este documento contradice una regla, un requisito o una restricción, prevalece la especificación y este documento debe corregirse.

## Herramientas

| Elemento | Decisión |
|---|---|
| Generación de la web | Astro, con salida estática |
| Contenido | Colección de contenido de Astro: un archivo Markdown por proyecto, con los textos en español e inglés y validación de los datos al construir |
| Ilustraciones | SVG isométrico generado al construir, a partir de piezas compartidas entre la escena y las tarjetas |
| Animaciones | CSS |
| Interacción | JavaScript propio, sin framework: filtros, panel de detalle y apariencia |
| Tipografías | Incluidas en la propia web, sin pedirlas a servicios externos |
| Escena 3D (fase 2) | Three.js |
| Entorno | Node.js instalado dentro de `code/.venv` |

## Organización

- Español en la raíz de la web e inglés en `/en/`.
- El panel de detalle es un elemento `<dialog>`, que gestiona el foco y se cierra con Escape.
- La apariencia sigue la preferencia del dispositivo hasta que el visitante la cambia; su elección se recuerda en su navegador.
- Los proyectos se ordenan por estado (Terminado, En curso, Parado, En mente) y, dentro de cada uno, del más reciente al más antiguo.

## Elementos propios

- **Lámpara:** se enciende en modo oscuro.
- **Panda:** duerme junto al proyecto parado, por el alias del propietario. Es el único elemento con animación continua: respira y ronca.
