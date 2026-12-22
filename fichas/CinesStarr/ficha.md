nombre: CineTrack (CineSStar)
estado: En curso
enlace:
fecha_inicio: 2026-11
fecha_fin:
tecnologias: Kotlin, Jetpack Compose, Material 3, Room (SQLite), Robolectric

Frase corta

Aplicación Android para llevar un registro personal de películas y series, sin necesidad de internet.

En qué se basa

Parte de la necesidad de tener en un solo sitio lo que una persona ha visto, lo que está viendo y lo que quiere ver, junto con sus notas y opiniones. Todo se guarda en el propio móvil, sin servidores externos ni conexión a internet.

Idea general

CineTrack es una aplicación para quien quiere llevar su propio catálogo de películas y series. Cada título tiene una ficha con su estado (pendiente, viendo o visto) y, si se desea, una nota de 0 a 10, géneros, idiomas, saga y una crítica personal. Los títulos se pueden agrupar, buscar con varios filtros y organizar en listas normales, por prioridad o en forma de ranking. Los datos se introducen a mano, porque la aplicación no consulta ningún catálogo externo. También permite guardar una copia de seguridad en un archivo y recuperarla después. La interfaz está en español.

Lo más destacado

- Fichas de películas y series con estado, nota, géneros, idiomas, saga y crítica. Solo el nombre es obligatorio.
- Biblioteca que se puede filtrar y agrupar por puntuación, saga, idioma, género o estado.
- Tres tipos de lista: normal, por prioridad (alta, media o baja) y ranking, que se puede reordenar.
- Búsqueda que combina varios filtros y no distingue tildes ni mayúsculas.
- Copia de seguridad en un archivo. Al importarla se añade lo que falta, sin borrar ni sustituir los datos existentes.

Situación actual

Hecho: las funciones principales previstas están programadas: fichas, biblioteca, listas, búsqueda y copia de seguridad. El proyecto incluye pruebas automáticas, que no se han ejecutado para preparar esta ficha.

Falta: no hay resultados anotados de las pruebas en móviles reales. Estas cubren el funcionamiento en distintas versiones de Android, la fluidez con 1000 títulos, el uso con lector de pantalla y la conservación de los datos tras reiniciar. La versión actual es la 0.1.0.

Publicación en una tienda de aplicaciones: [por confirmar]

Objeto que lo representa

Una claqueta de cine con una ficha de papel sujeta. La claqueta se reconoce enseguida como símbolo del cine, y la ficha representa las notas personales que se guardan de cada título.
