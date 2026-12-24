---
nombre: Laboratorio Wi‑Fi CSI
estado: En curso
enlace:
fecha_inicio: 2026-12
fecha_fin:
tecnologias: Python, FastAPI, MQTT, SQLite, JavaScript, NumPy

Frase corta

Laboratorio casero para detectar movimiento en las habitaciones con la señal Wi‑Fi, sin cámaras ni micrófonos.

En qué se basa

Saber si hay movimiento en una habitación suele requerir cámaras o sensores específicos, y las cámaras afectan a la privacidad. Este proyecto parte de otra idea: cuando una persona se mueve, altera las ondas Wi‑Fi que ya hay en casa. Midiendo esos cambios se puede detectar el movimiento, aunque no quién lo produce.

Idea general

Es un proyecto personal, pensado para usarse en casa. Unas placas pequeñas con Wi‑Fi, repartidas por las habitaciones, medirán cómo cambia la señal del router y enviarán los datos a un servidor doméstico. El servidor los analiza y los muestra en una página web privada, para móvil y ordenador. Desde ella se puede ver si hay movimiento, grabar pruebas, compararlas y seguir paso a paso cómo se llega a cada conclusión. Tiene un límite conocido: una persona quieta puede no detectarse.

Lo más destacado

Todo esto funciona por ahora con sensores simulados, no con placas reales:

- Muestra en directo si hay movimiento.
- Enseña en directo el camino desde la señal hasta la conclusión, con un método de detección propio y experimental.
- Permite grabar pruebas con etiquetas, ordenarlas en carpetas y compararlas.
- Avisa en el panel de qué partes del sistema funcionan y cuáles no.

Situación actual

Hecho: el programa del servidor, la página web, el simulador de sensores y la instalación en un servidor doméstico.

En marcha: un ajuste para que el servidor pueda compartirse con otros programas.

Falta: incorporar las placas reales, instalarlas y calibrarlas, y medir cuánto acierta el sistema en una casa de verdad. Hasta entonces no hay datos de precisión. Más adelante se quiere añadir la intensidad del movimiento.

Fecha prevista de finalización: [por confirmar].

Objeto que lo representa

Un router Wi‑Fi con sus antenas. Es un aparato que casi todo el mundo reconoce y es el origen de la señal que el proyecto utiliza para detectar el movimiento.
