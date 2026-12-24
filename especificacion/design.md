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
- El resumen completo de cada proyecto se despliega en la propia lista con un elemento `<details>`.
- La apariencia sigue la preferencia del dispositivo hasta que el visitante la cambia; su elección se recuerda en su navegador.
- Los proyectos se ordenan por estado (Terminado, En curso, Parado, En mente) y, dentro de cada uno, del más reciente al más antiguo.

## Estilo visual

La web es una lámina de dibujo técnico: papel, trazo de tinta, cotas y cajetín. Solo los proyectos llevan color. El estado se ve en cómo está dibujado cada uno:

| Estado | Dibujo |
|---|---|
| Terminado | Montado, con línea continua |
| En curso | Despiezado; se ensambla al señalarlo |
| Parado | Guardado bajo una funda translúcida, que se retira al señalarlo |
| En mente | Solo el contorno, en línea discontinua |

## Elementos propios

- **Lámpara:** cambia entre modo claro y oscuro, igual que el botón del menú. El modo oscuro es la misma lámina en negativo.
- **Panda:** duerme en el taller y firma el cajetín, por el alias del propietario. Su respiración es la única animación continua.
