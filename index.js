// Se requieren las dependencias necesarias e instaladas
const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');


// Inicializacion
const app = express();
const server = http.createServer(app);
const io = new Server(server);


// Objeto para almacenar el historial de mensajes por sala
const messageHistory = {};

// Middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));


// Logica de Sockets
io.on('connection', (socket) => {
  console.log('Un usuario se ha conectado ✅');

  let userRoom = ''; // Variable para guardar la sala actual del usuario

    // Manejar el evento de unirse a una sala
  socket.on('join room', (room) => {
    userRoom = room;
    socket.join(room); // Unimos al socket a la sala especificada
    
    // Si la sala no tiene historial, la inicializamos
    if (!messageHistory[room]) {
      messageHistory[room] = [];
    }
    // Enviamos el historial de mensajes al usuario que se unió
    socket.emit('load history', messageHistory[room]);
    // Notificamos solo a los de esa sala
    socket.broadcast.to(room).emit('user notification', `Un nuevo usuario se ha unido a la sala ${room}.`);
  });

    // Listener para recibir mensajes
  socket.on('chat message', ({ msg, room }) => {
    // Reenviamos el mensaje solo a los sockets en esa sala
    io.to(room).emit('chat message', msg);

    // Guardamos el mensaje en el historial de la sala
    messageHistory[room].push(msg);
    // Nos aseguramos de que el historial no exceda los 10 mensajes
    if (messageHistory[room].length > 10) {
      messageHistory[room].shift(); // Elimina el mensaje más antiguo
    }
  });
  
  // Listeners para "typing" y "stop typing"
  socket.on('typing', (room) => {
    socket.broadcast.to(room).emit('user typing');
  });

  socket.on('stop typing', (room) => {
    socket.broadcast.to(room).emit('user stop typing');
  });

  // Manejar la desconexión del usuario
  socket.on('disconnect', () => {
    console.log('El usuario se ha desconectado. ❌');
    if (userRoom) {
      // Notificamos solo a la sala en la que estaba el usuario
      io.to(userRoom).emit('user notification', `Un usuario ha abandonado la sala ${userRoom}.`);
    }
  });
});


// Servidor
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});