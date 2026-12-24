---
nombre: Laboratorio Wi-Fi CSI
estado: en-curso
objeto: router
inicio: "2026-12"
tecnologias: [Python, FastAPI, MQTT, SQLite, JavaScript, NumPy]
# Funciona en una casa real: no escribas qué habitaciones mide, quién vive en ella ni si guarda un historial.
es:
  frase: "Laboratorio casero para detectar movimiento en las habitaciones con la señal Wi-Fi, sin cámaras ni micrófonos."
  base: "Saber si hay movimiento en una habitación suele requerir cámaras o sensores específicos, y las cámaras afectan a la privacidad. Este proyecto parte de otra idea: cuando una persona se mueve, altera las ondas Wi-Fi que ya hay en casa. Midiendo esos cambios se puede detectar el movimiento, aunque no quién lo produce."
  idea: "Es un proyecto personal, pensado para usarse en casa. Unas placas pequeñas con Wi-Fi medirán cómo cambia la señal del router y enviarán los datos a un servidor doméstico, que los analiza y los muestra en una página web privada. Desde ella se puede ver si hay movimiento, grabar pruebas, compararlas y seguir paso a paso cómo se llega a cada conclusión. Tiene un límite conocido: una persona quieta puede no detectarse. Por ahora funciona con sensores simulados, no con placas reales."
  destacados:
    - "Muestra en directo si hay movimiento, de momento con datos simulados."
    - "Enseña el camino desde la señal hasta la conclusión, con un método de detección propio y experimental."
    - "Permite grabar pruebas con etiquetas, ordenarlas en carpetas y compararlas."
    - "Avisa en el panel de qué partes del sistema funcionan y cuáles no."
  hecho: "El programa del servidor, la página web, el simulador de sensores y la instalación en un servidor doméstico."
  falta: "Incorporar las placas reales, instalarlas y calibrarlas, y medir cuánto acierta el sistema en una casa de verdad. Hasta entonces no hay datos de precisión. Más adelante se quiere añadir la intensidad del movimiento."
en:
  frase: "Home lab for detecting movement in rooms from the Wi-Fi signal, without cameras or microphones."
  base: "Knowing whether there is movement in a room usually takes cameras or dedicated sensors, and cameras affect privacy. This project starts from another idea: when a person moves, they disturb the Wi-Fi waves already present at home. Measuring those changes makes it possible to detect movement, though not who causes it."
  idea: "It is a personal project, designed for use at home. Small Wi-Fi boards will measure how the router's signal changes and send the data to a home server, which analyses it and shows it on a private website. There you can see whether there is movement, record tests, compare them and follow step by step how each conclusion is reached. It has a known limit: a person who stays still may not be detected. For now it runs with simulated sensors, not real boards."
  destacados:
    - "Shows live whether there is movement, with simulated data for now."
    - "Shows the path from the signal to the conclusion, using its own experimental detection method."
    - "Lets you record labelled tests, sort them into folders and compare them."
    - "Shows on the dashboard which parts of the system are working and which are not."
  hecho: "The server program, the website, the sensor simulator and the installation on a home server."
  falta: "Adding the real boards, installing and calibrating them, and measuring how accurate the system is in a real home. Until then there is no accuracy data. Later on, the aim is to add the intensity of the movement."
---
