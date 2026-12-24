# Reglas de negocio

Identificadores `RN-NN`.

### RN-01. Estado único
- **Descripción:** Cada proyecto está siempre en un único estado: Terminado, En curso, Parado o En mente.
- **Prioridad:** Alta
- **Origen:** inicio.md, Estados de un proyecto
- **Estado:** Confirmado

### RN-02. Enlace solo si está subido
- **Descripción:** Un proyecto tiene enlace solo si está publicado con GitHub Pages.
- **Prioridad:** Alta
- **Origen:** inicio.md, Estados de un proyecto
- **Estado:** Confirmado

### RN-03. Sin datos sin confirmar
- **Descripción:** Un dato desconocido o pendiente de confirmar no se publica.
- **Prioridad:** Alta
- **Origen:** propietario
- **Estado:** Confirmado

### RN-04. Sin código
- **Descripción:** De un proyecto nunca se muestra su código.
- **Prioridad:** Alta
- **Origen:** inicio.md, Qué no incluye
- **Estado:** Confirmado

### RN-05. Motivo de parada
- **Descripción:** Solo un proyecto parado puede mostrar un motivo de parada, y únicamente cuando el propietario lo ha indicado.
- **Prioridad:** Media
- **Origen:** propietario
- **Estado:** Confirmado

### RN-06. Estados sin proyectos
- **Descripción:** Un estado sin proyectos no se ofrece como filtro.
- **Prioridad:** Media
- **Origen:** propietario
- **Estado:** Propuesto
