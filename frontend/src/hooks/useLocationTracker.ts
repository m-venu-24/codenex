import { useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { io, Socket } from 'socket.io-client';

const useLocationTracker = () => {
    const { user, token, isAuthenticated } = useAuth();
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        if (!isAuthenticated || !user) return;

        // Initialize Socket.IO
        socketRef.current = io('http://localhost:5000', {
            auth: { token }
        });

        // Join appropriate rooms
        if (user.role === 'admin') {
            socketRef.current.emit('join', 'high-authority');
        }

        const reportLocation = () => {
            if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition(
                    async (position) => {
                        const { latitude, longitude } = position.coords;

                        // 1. Update via REST for persistence
                        try {
                            await fetch('http://localhost:5000/api/users/location', {
                                method: 'PUT',
                                headers: {
                                    'Content-Type': 'application/json',
                                    'Authorization': `Bearer ${token}`
                                },
                                body: JSON.stringify({ latitude, longitude })
                            });
                        } catch (err) {
                            console.error('Failed to update location via REST:', err);
                        }

                        // 2. Broadcast via Socket.IO for real-time
                        if (socketRef.current) {
                            socketRef.current.emit('update-location', {
                                userId: user.id,
                                name: user.name,
                                latitude,
                                longitude
                            });
                        }
                    },
                    (error) => {
                        console.error('Geolocation error:', error);
                    },
                    { enableHighAccuracy: true }
                );
            }
        };

        // Initial report
        reportLocation();

        // Periodic report every 60 seconds
        const interval = setInterval(reportLocation, 60000);

        return () => {
            clearInterval(interval);
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [isAuthenticated, user, token]);

    return socketRef.current;
};

export default useLocationTracker;
