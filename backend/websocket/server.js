const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('New client connected');

    // Emit mock live data every 30 seconds
    const interval = setInterval(() => {
        const mockData = {
            cases: Math.floor(Math.random() * 200),
            riskLevel: Math.random() > 0.7 ? 'HIGH' : 'MEDIUM',
            timestamp: new Date().toISOString()
        };
        socket.emit('dashboard-update', mockData);
    }, 30000);

    socket.on('disconnect', () => {
        console.log('Client disconnected');
        clearInterval(interval);
    });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`WebSocket server running on port ${PORT}`));
