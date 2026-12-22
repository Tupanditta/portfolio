# Requisitos

Identificadores `RF-NN` y `RNF-NN`.

## Requisitos funcionales

### RF-01. Consultar la lista de proyectos
- **Descripción:** El sistema debe permitir que el visitante vea todos los proyectos, con su nombre y una frase, para conocer qué ha hecho el propietario.
- **Prioridad:** Alta
- **Origen:** inicio.md, Idea general
- **Estado:** Confirmado

### RF-02. Identificar el estado
- **Descripción:** El sistema debe permitir que el visitante reconozca el estado de cada proyecto, escrito y representado en su objeto, para saber en qué punto está.
- **Prioridad:** Alta
- **Origen:** inicio.md, Estados de un proyecto
- **Estado:** Confirmado

### RF-03. Filtrar por estado
- **Descripción:** El sistema debe permitir que el visitante vea solo los proyectos de un estado para encontrar los que le interesan.
- **Prioridad:** Alta
- **Origen:** inicio.md, Decisiones tomadas
- **Estado:** Confirmado

### RF-04. Consultar el resumen de un proyecto
- **Descripción:** El sistema debe permitir que el visitante lea en qué se basa, la idea general, lo más destacado, la situación actual, las tecnologías y las fechas de un proyecto para entenderlo sin ver su código.
- **Prioridad:** Alta
- **Origen:** inicio.md, Qué se muestra de cada proyecto; propietario
- **Estado:** Confirmado

### RF-05. Visitar un proyecto publicado
- **Descripción:** El sistema debe permitir que el visitante acceda a un proyecto publicado para probarlo.
- **Prioridad:** Alta
- **Origen:** inicio.md, Qué se muestra de cada proyecto
- **Estado:** Confirmado

### RF-06. Cambiar de idioma
- **Descripción:** El sistema debe permitir que el visitante consulte la web en español o en inglés para leerla en el idioma que prefiera.
- **Prioridad:** Media
- **Origen:** propietario
- **Estado:** Confirmado

### RF-07. Cambiar entre modo claro y oscuro
- **Descripción:** El sistema debe permitir que el visitante cambie entre modo claro y oscuro para elegir la apariencia de la web.
- **Prioridad:** Baja
- **Origen:** inicio.md, Concepto visual
- **Estado:** Propuesto

### RF-08. Conocer al autor
- **Descripción:** El sistema debe permitir que el visitante vea el nombre, el alias, los estudios, la frase de presentación y la forma de trabajar del propietario para saber de quién son los proyectos.
- **Prioridad:** Alta
- **Origen:** propietario
- **Estado:** Confirmado

### RF-09. Filtrar desde la escena
- **Descripción:** El sistema debe permitir que el visitante pulse una zona del taller para ver los proyectos del estado que representa.
- **Prioridad:** Media
- **Origen:** inicio.md, Concepto visual
- **Estado:** Confirmado

### RF-10. Mantener los proyectos
- **Descripción:** El sistema debe permitir que el propietario añada o modifique un proyecto editando un único archivo para mantener el portfolio al día.
- **Prioridad:** Alta
- **Origen:** inicio.md, Decisiones tomadas
- **Estado:** Confirmado

## Requisitos no funcionales

### RNF-01. Contraste y teclado
- **Descripción:** La web debe poder leerse y usarse sin ratón.
- **Medida:** contraste mínimo de 4,5:1 en los textos; todas las acciones se completan solo con el teclado y con el foco visible.
- **Prioridad:** Alta
- **Origen:** inicio.md, Criterios
- **Estado:** Propuesto

### RNF-02. Movimiento reducido
- **Descripción:** La web debe respetar a quien desactiva las animaciones en su dispositivo.
- **Medida:** 0 animaciones activas con `prefers-reduced-motion: reduce`.
- **Prioridad:** Alta
- **Origen:** inicio.md, Concepto visual
- **Estado:** Confirmado

### RNF-03. Adaptación a pantallas
- **Descripción:** La web debe poder usarse en móvil y en escritorio.
- **Medida:** sin desplazamiento horizontal de la página entre 320 y 1920 px de ancho.
- **Prioridad:** Alta
- **Origen:** inicio.md, Concepto visual
- **Estado:** Confirmado

### RNF-04. Peso de la página
- **Descripción:** La primera fase debe ser ligera.
- **Medida:** menos de 500 KB transferidos en la primera carga.
- **Prioridad:** Media
- **Origen:** inicio.md, Concepto visual
- **Estado:** Propuesto

### RNF-05. Movimiento contenido
- **Descripción:** Las animaciones no deben distraer de la lectura.
- **Medida:** como máximo un elemento con animación continua a la vista.
- **Prioridad:** Media
- **Origen:** inicio.md, Concepto visual
- **Estado:** Confirmado
