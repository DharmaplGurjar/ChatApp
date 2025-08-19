const socket = io();

const roomInput = document.getElementById('roomInput');
const joinButton = document.getElementById('joinButton');
const currentRoom = document.getElementById('currentRoom');

const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const messageDisplay = document.getElementById('messageDisplay');

let activeRoom = null;

joinButton.addEventListener('click', () => {
    const room = roomInput.value.trim();
    if (room !== '') {
        socket.emit('join-room', room);
    }
});

socket.on('joined-room', (room) => {
    activeRoom = room;
    currentRoom.textContent = `Current Room: ${room}`;
    messageDisplay.innerHTML = ''; // clear old messages
});

sendButton.addEventListener('click', () => {
    const message = messageInput.value.trim();
    if (message !== '' && activeRoom) {
        socket.emit('message', { room: activeRoom, message });
        messageInput.value = '';
    } else if (!activeRoom) {
        alert('Please join a room first!');
    }
});

socket.on('new-message', ({ message, room }) => {
    const msgElement = document.createElement('div');
    msgElement.textContent = `[${room}] ${message}`;
    messageDisplay.appendChild(msgElement);
    messageDisplay.scrollTop = messageDisplay.scrollHeight;
});
