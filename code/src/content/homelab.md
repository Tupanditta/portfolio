---
# Contenido de la sección «Mi homelab». Cuando algo avance, muévelo entre "funciona", "ahora" y "despues",
# en español y en inglés, y cambia "actualizado".
# Es un servidor en marcha: no escribas direcciones, nombres de red, usuarios ni fallos sin resolver.
inicio: "2026-11"
actualizado: "2026-12"
tecnologias: [Ubuntu Server, Docker, Bash, systemd, Tailscale, Git]
es:
  titulo: "Mi homelab"
  frase: "Un portátil antiguo convertido en servidor, donde aprendo lo que hay debajo de las aplicaciones."
  intro:
    - "Mis otros proyectos son aplicaciones. Este es otro mundo: un servidor en casa que administro yo, desde el sistema operativo hasta los avisos que me llegan al móvil. Nunca está terminado, porque siempre le añado algo."
    - "Empecé con un portátil de 4 GB de memoria. Borré Windows, instalé Ubuntu Server y desde entonces lo manejo a distancia, escribiendo comandos. Con tan pocos recursos, tengo que medir antes de añadir algo y decidir qué merece la pena."
  funciona:
    - { titulo: "Acceso desde cualquier sitio", texto: "Entro por una red privada cifrada, sin abrir puertos en el router." }
    - { titulo: "Panel de servicios", texto: "Una página para ver y gestionar los nueve contenedores en marcha." }
    - { titulo: "Vigilancia y avisos", texto: "El móvil me avisa si algo cae, se calienta o deja de responder." }
    - { titulo: "Laboratorio de C", texto: "Programo en C desde el navegador, aislado del resto del servidor." }
    - { titulo: "Copias cifradas", texto: "Se guardan también en otro ordenador, y he comprobado que se pueden restaurar." }
    - { titulo: "Configuración en Git", texto: "Con una guía para reconstruir el servidor en otra máquina." }
  ahora:
    - { titulo: "Laboratorio Wi-Fi CSI", texto: "Un sistema propio para detectar movimiento en casa a partir de los cambios en la señal Wi-Fi, sin cámaras ni micrófonos. El programa ya funciona en el servidor con sensores simulados. Faltan los reales." }
  despues:
    - { titulo: "Carpetas compartidas para toda la casa" }
    - { titulo: "Copias de seguridad automáticas" }
    - { titulo: "DNS propio, con bloqueo de anuncios" }
    - { titulo: "Una dirección con HTTPS para cada servicio" }
    - { titulo: "Gestor de contraseñas propio" }
    - { titulo: "Servidor de Git con pruebas automáticas" }
    - { titulo: "Reconstruir el servidor entero con Ansible" }
  aprendo:
    - { titulo: "Linux", texto: "Usuarios y permisos, servicios que arrancan solos, registros y scripts." }
    - { titulo: "Redes", texto: "Direcciones, puertos, DNS, cortafuegos y VPN." }
    - { titulo: "Contenedores", texto: "Tener cada servicio aislado, con límites y con los permisos justos." }
    - { titulo: "Seguridad", texto: "Entrar con llaves en vez de contraseñas, cifrar y exponer lo mínimo a internet." }
    - { titulo: "Fiabilidad", texto: "Vigilar el servidor, hacer copias y saber recuperarlo si algo falla." }
en:
  titulo: "My homelab"
  frase: "An old laptop turned into a server, where I learn what lies beneath the apps."
  intro:
    - "My other projects are apps. This is a different world: a server at home that I manage myself, from the operating system to the alerts I get on my phone. It is never finished, because I am always adding something."
    - "I started with a laptop with 4 GB of memory. I wiped Windows, installed Ubuntu Server and have run it remotely by typing commands ever since. With so few resources, I have to measure before adding anything and decide what is worth it."
  funciona:
    - { titulo: "Access from anywhere", texto: "I connect over an encrypted private network, without opening ports on the router." }
    - { titulo: "Service dashboard", texto: "One page to see and manage the nine containers that are running." }
    - { titulo: "Monitoring and alerts", texto: "My phone tells me if something goes down, gets hot or stops responding." }
    - { titulo: "C lab", texto: "I program in C from the browser, isolated from the rest of the server." }
    - { titulo: "Encrypted backups", texto: "They are also kept on another computer, and I have checked that they can be restored." }
    - { titulo: "Configuration in Git", texto: "With a guide to rebuild the server on another machine." }
  ahora:
    - { titulo: "Wi-Fi CSI lab", texto: "My own system for detecting movement at home from changes in the Wi-Fi signal, without cameras or microphones. The software already runs on the server with simulated sensors. The real ones are still to come." }
  despues:
    - { titulo: "Shared folders for the whole house" }
    - { titulo: "Automatic backups" }
    - { titulo: "My own DNS, with ad blocking" }
    - { titulo: "An HTTPS address for each service" }
    - { titulo: "My own password manager" }
    - { titulo: "A Git server with automated tests" }
    - { titulo: "Rebuilding the whole server with Ansible" }
  aprendo:
    - { titulo: "Linux", texto: "Users and permissions, services that start on their own, logs and scripts." }
    - { titulo: "Networking", texto: "Addresses, ports, DNS, firewalls and VPNs." }
    - { titulo: "Containers", texto: "Keeping each service isolated, with limits and only the permissions it needs." }
    - { titulo: "Security", texto: "Logging in with keys instead of passwords, encrypting, and exposing as little as possible to the internet." }
    - { titulo: "Reliability", texto: "Monitoring the server, making backups and knowing how to recover it when something fails." }
---
