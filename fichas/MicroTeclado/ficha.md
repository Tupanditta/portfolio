---
nombre: MicroTeclado 1.0
estado: En mente
enlace:
fecha_inicio: [por confirmar]
fecha_fin:
tecnologias: Adafruit MacroPad RP2040, C++, Python, USB (previstas)

Frase corta

Un teclado pequeño de 12 teclas y una rueda para lanzar atajos, con un aviso en pantalla del modo activo.

En qué se basa

Al programar, navegar o leer documentos se repiten muchas acciones, y algunas exigen combinaciones de teclas incómodas. El proyecto parte de la idea de reunirlas en un teclado auxiliar. Como cada tecla cambia de función según el modo elegido, también hace falta ver con facilidad qué modo está activo.

Idea general

MicroTeclado es un teclado auxiliar que se conectará al ordenador por USB. Tendrá 12 teclas, una rueda giratoria y una pequeña pantalla. Está pensado para quien programa, navega por internet o lee documentos en el ordenador.

Cada actividad tendrá su propio modo, y las teclas harán cosas distintas en cada uno: por ejemplo, abrir una pestaña, pasar de página o escribir una orden larga. Al girar la rueda se cambiará de modo, y una pequeña ventana en el ordenador mostrará cuál está activo. Los atajos funcionarán aunque esa ventana esté cerrada, porque el ordenador lo reconocerá como un teclado normal.

Lo más destacado

Todavía no hay funciones terminadas. Lo que se pretende es:

- Ofrecer tres modos: programación, navegación y lectura de documentos.
- Cambiar de modo girando la rueda.
- Mostrar el modo activo en una ventana flotante del ordenador.
- Mostrarlo también en la pantalla del propio teclado, por si la ventana no está abierta.
- Que los atajos funcionen sin depender del programa del ordenador.

Situación actual

Hecho: hay una descripción general del diseño, una primera propuesta de los tres modos, una guía sobre la tecnología necesaria y unas notas de aprendizaje.

Falta: completar los requisitos y la planificación, que están casi vacíos, y crear tanto el programa del teclado como el del ordenador. También queda por aclarar el uso de la rueda, porque el diseño le asigna a la vez el cambio de modo y otras funciones, como el zoom.

Objeto que lo representa

Un teclado pequeño con 12 teclas y una rueda en una esquina. Es la forma del aparato previsto y se reconoce a simple vista, y la rueda recuerda su idea principal: cambiar de modo con un giro.
