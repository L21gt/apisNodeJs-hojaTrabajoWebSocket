Luis Velasquez  
Carnet 24011341  
Curso NodeJS avanzado - 4to Semestre  
Tarea - Hoja de Trabajo WebSocket

## Objetivo de la actividad

Comprender cómo funcionan los WebSockets y aplicar Socket.IO para crear una aplicación en
tiempo real que permita comunicación bidireccional entre cliente y servidor. Al finalizar, deberias
ser capaz de explicar y demostrar cómo fluye la información entre los usuarios conectados.

## Instrucciones

1. Crea un nuevo proyecto de Node.js e instala las dependencias necesarias (express y
   socket.io).
2. Implementa un servidor básico con Express y Socket.IO que permita a los clientes
   conectarse.
3. Construye una página HTML (simple) que se conecte con el servidor usando Socket.IO y
   que permita enviar y recibir mensajes en tiempo real.
4. Cuando un usuario se conecte o desconecte, el sistema debe notificarlo a todos los demás
   usuarios.
5. Elige y desarrolla una mejora adicional de la siguiente lista:
   - Mostrar un aviso cuando alguien está escribiendo (“Usuario X está
     escribiendo…”).
   - Implementar salas de chat (por ejemplo: “General” y “Soporte”).
   - Guardar en memoria los últimos 10 mensajes y mostrarlos cuando un nuevo
     usuario se conecte.
6. Prueba tu aplicación con al menos dos pestañas del navegador abiertas para verificar que
   los mensajes se envían y reciben en tiempo real.
7. Crea un archivo README.md en el que expliques:
   - Qué construiste.
   - Cómo funciona la comunicación con sockets en tu aplicación.
   - Qué aprendiste al realizar el ejercicio.

# Hoja de Trabajo - Chat con WebSockets (Documentacion)

Este proyecto es una aplicación de chat en tiempo real desarrollada para el curso de NodeJS Avanzado. El objetivo principal era comprender y aplicar la comunicación bidireccional entre cliente y servidor utilizando WebSockets a través de la librería Socket.IO.

Tecnologías Utilizadas

```
- Backend: Node.js, Express.js
- Comunicación en Tiempo Real: Socket.IO
- Frontend: HTML5, CSS3, JavaScript (Vanilla)
```

Características Implementadas

```
- Conexión de múltiples clientes al servidor de chat.
- Envío y recepción de mensajes en tiempo real entre todos los usuarios.
- Notificaciones automáticas cuando un usuario se une o abandona el chat.
```

Mejoras opcionales implementadas

```
- Mejora 1: Indicador en tiempo real que muestra cuando "Alguien está escribiendo...".
- Mejora 2: Implementación de Salas de Chat ("General" y "Soporte") para segmentar la comunicación.
- Mejora 3: Historial de los últimos 10 mensajes que se carga para los nuevos usuarios al unirse a una sala.
```

### ¿Cómo funciona la comunicación con Sockets en esta aplicación?

A diferencia del modelo tradicional de petición-respuesta de HTTP, esta aplicación utiliza WebSockets (a través de Socket.IO) para mantener una conexión persistente y abierta entre cada cliente y el servidor. Esto permite que la comunicación fluya en ambas direcciones en cualquier momento.

El flujo de información es el siguiente:

### Conexión inicial:

Cuando un usuario abre la página web, el JavaScript del cliente ejecuta io(), lo que establece una conexión WebSocket con el servidor. El servidor detecta esto con el evento io.on('connection', ...), creando un socket único para ese usuario.

### Unirse a una sala:

El cliente elige una sala y emite un evento socket.emit('join room', 'NombreDeLaSala'). El servidor escucha este evento y usa la función socket.join('NombreDeLaSala') para suscribir a ese usuario a ese canal específico.

### Envío de un mensaje:

El usuario escribe un mensaje y presiona "Enviar".

El cliente captura el mensaje y lo emite al servidor con un evento personalizado, por ejemplo: `socket.emit('chat message', { msg: 'Hola a todos', room: 'General' }).`

El servidor tiene un "listener" `socket.on('chat message', ...) ` que se activa al recibir el evento.

Al recibirlo, el servidor no le responde solo a quien lo envió, sino que lo retransmite a todos los clientes conectados a esa sala específica usando `io.to('General').emit('chat message', 'Hola a todos')`.

### Recepción del mensaje:

Todos los clientes en la sala "General" están escuchando con un socket.`on('chat message', ...)` en su código. Cuando el servidor emite el evento, este se activa en sus navegadores, y el JavaScript se encarga de mostrar el mensaje en la pantalla.

Eventos como el de "usuario escribiendo" funcionan de manera similar, pero usan `socket.broadcast.to(room).emit(...)`. La palabra clave broadcast es muy útil, ya que le dice al servidor que envíe el mensaje a todos en la sala excepto a la persona que está escribiendo, lo cual es más eficiente.

## ¿Qué aprendí al realizar este ejercicio?

Este proyecto fue una excelente introducción práctica al mundo de las aplicaciones en tiempo real. Mis principales aprendizajes fueron:

### El paradigma de eventos:

Entendí que la comunicación con sockets no se basa en peticiones, sino en la emisión (emit) y escucha (on) de eventos con nombre. El servidor y el cliente reaccionan a estos eventos, lo que se siente muy diferente a una API REST tradicional.

### La diferencia entre io.emit, socket.emit y socket.broadcast.emit:

Aprendí en la práctica cuándo usar cada uno. socket.emit es para hablarle a un solo cliente (como enviarle el historial), io.emit es para hablarles a todos (un mensaje de chat) y socket.broadcast.emit es para hablarles a todos los demás (notificar que me conecté).

### El poder de las "Salas" (Rooms):

Me di cuenta de lo fácil que Socket.IO hace el poder segmentar la comunicación. La idea de unir sockets a canales específicos con socket.join() y luego enviar mensajes dirigidos con io.to() es increíblemente potente y simplifica mucho la lógica que de otra forma sería muy compleja.

### La gestión del "estado" en el servidor:

Al implementar el historial de mensajes, tuve que crear una variable en el servidor (messageHistory) para guardar datos entre conexiones. Esto me hizo pensar en cómo el servidor de sockets puede mantener un estado temporal, a diferencia de un servidor HTTP que a menudo no guarda estado entre peticiones.

En resumen, este ejercicio me permitió construir desde cero el ciclo completo de una aplicación en tiempo real, entendiendo cómo fluye la información y cómo las diferentes herramientas de Socket.IO resuelven problemas comunes de comunicación.

## ¿Cómo ejecutar el proyecto?

Clonar o descargar el repositorio.

En la terminal, dentro de la carpeta del proyecto, ejecutar npm install para instalar las dependencias (Express y Socket.IO).

Iniciar el servidor con el comando node index.js.

Abrir un navegador web y visitar http://localhost:3000. Abrir varias pestañas para simular múltiples usuarios.
