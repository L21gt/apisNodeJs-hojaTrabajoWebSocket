const socket = io(); // Conexión al servidor de Socket.io

// Elementos del DOM
const form = document.getElementById('form'); // Formulario de envío de mensajes
const input = document.getElementById('input'); // Campo de entrada de texto
const messages = document.getElementById('messages'); // Lista para mostrar mensajes
const typingNotification = document.getElementById('typing-notification'); // Elemento para mostrar notificaciones de escritura

// Elementos para la selección de sala
const roomSelection = document.getElementById('room-selection');
const chatContainer = document.getElementById('chat-container');
const generalRoomBtn = document.getElementById('general-room');
const supportRoomBtn = document.getElementById('support-room');

let currentRoom = ''; // Variable para guardar la sala actual

// Función para unirse a una sala
const joinRoom = (room) => {
  currentRoom = room;
  socket.emit('join room', room); // Avisamos al servidor
  roomSelection.style.display = 'none'; // Ocultamos selección de sala
  chatContainer.style.display = 'block'; // Mostramos el chat
  // Hacemos foco en el input para que el usuario pueda escribir de inmediato
  input.focus();
};

// Manejar clics en los botones de sala
generalRoomBtn.addEventListener('click', () => joinRoom('General'));
supportRoomBtn.addEventListener('click', () => joinRoom('Soporte'));



// Logica para emitir evento "typing" cuando el usuario está escribiendo
input.addEventListener('input', function () {
    // si hay algun valor (texto) en el input, emitimos el evento "typing"
    if (input.value) {
    socket.emit('typing', currentRoom);
    } else {
    socket.emit('stop typing', currentRoom);
    }
});

// Evento para enviar mensajes al servidor
form.addEventListener('submit', function(e) {
  e.preventDefault();// Evita el envío del formulario por defecto
  if (input.value && currentRoom) {
    socket.emit('chat message', { msg: input.value, room: currentRoom });
    // Al enviar, también nos aseguramos de emitir 'stop typing'
    socket.emit('stop typing', currentRoom);
    input.value = '';
  }
});

// Evento para recibir mensajes del servidor
socket.on('chat message', function(msg) { // Escucha el evento 'chat message' del servidor
  const item = document.createElement('li'); // Crea un nuevo elemento de lista
  item.textContent = msg; // Asigna el mensaje recibido al contenido del elemento
  messages.appendChild(item);  // Agrega el nuevo mensaje a la lista de mensajes
  window.scrollTo(0, document.body.scrollHeight);  // Desplaza la vista hacia el final de la página
});

// Escuchar los eventos de notificacion del servidor
socket.on('user notification', function(notification) {
  const item = document.createElement('li');
  item.textContent = notification;
  // añadir un estilo para que se distingan las notificaciones
  item.style.fontStyle = 'italic';
  item.style.textAlign = 'center';
  item.style.color = '#777';
  messages.appendChild(item);
    window.scrollTo(0, document.body.scrollHeight);
});

// Escuchar cuando alguien esta escribiendo
socket.on('user typing', () => {
    typingNotification.textContent = 'Alguien está escribiendo...';
});

// Escuchar cuando alguien deja de escribir
socket.on('user stop typing', () => {
    typingNotification.textContent = '';
});

// Recibimos el historial de mensajes al unirnos a una sala
socket.on('load history', (history) => {
    // limpiamos la lista de mensajes por si acaso
    messages.innerHTML = '';
    // recorremos el historial y creamos un <li> por cada mensaje
    history.forEach((msg) => {
        const item = document.createElement('li');
        item.textContent = msg;
        messages.appendChild(item);
    });
    // Hacemos scroll hasta el final
    window.scrollTo(0, document.body.scrollHeight);
});