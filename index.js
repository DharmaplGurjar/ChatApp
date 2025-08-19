const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('join-room', (room) => {
        socket.join(room);
        console.log(`${socket.id} joined room ${room}`);
        socket.emit('joined-room', room);
    });

    socket.on('message', ({ room, message }) => {
        console.log(`Message in ${room}: ${message}`);
        io.to(room).emit('new-message', { message, room });
    });

    socket.on('disconnect', () => {
        console.log('Disconnected:', socket.id);
    });
});

server.listen(3333, () => {
    console.log('Server is running on port 3333');
});
