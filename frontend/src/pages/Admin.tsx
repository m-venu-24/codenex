import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import useLocationTracker from '../hooks/useLocationTracker';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Users, Map as MapIcon, Search } from 'lucide-react';
import L from 'leaflet';

// Fix Leaflet icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

interface UserLocation {
    userId: string;
    name: string;
    latitude: number;
    longitude: number;
    timestamp: string | Date;
}

const Admin: React.FC = () => {
    const { token } = useAuth();
    const socket = useLocationTracker();
    const [users, setUsers] = useState<any[]>([]);
    const [liveLocations, setLiveLocations] = useState<Record<string, UserLocation>>({});

    // Fetch all users initially
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/users', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = res.ok ? await res.json() : { success: false };
                if (data.success) {
                    setUsers(data.data);
                    // Map existing lastLocations
                    const initialLocs: Record<string, UserLocation> = {};
                    data.data.forEach((u: any) => {
                        if (u.lastLocation?.latitude) {
                            initialLocs[u._id] = {
                                userId: u._id,
                                name: u.name,
                                latitude: u.lastLocation.latitude,
                                longitude: u.lastLocation.longitude,
                                timestamp: u.lastLocation.timestamp
                            };
                        }
                    });
                    setLiveLocations(initialLocs);
                }
            } catch (err) {
                console.error('Error fetching users:', err);
            }
        };

        fetchUsers();
    }, [token]);

    // Handle live updates from socket
    useEffect(() => {
        if (!socket) return;

        socket.on('location-broadcast', (data: UserLocation) => {
            setLiveLocations(prev => ({
                ...prev,
                [data.userId]: data
            }));
        });

        return () => {
            socket.off('location-broadcast');
        };
    }, [socket]);

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-black text-gray-900">High-Authority Portal</h2>
                    <p className="text-gray-500">Security & Surveillance Overview</p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">Live Monitoring Active</span>
                    </div>
                </div>
            </div>

            {/* Live Map */}
            <div className="bg-white p-4 rounded-3xl shadow-xl border border-gray-100 h-[500px] overflow-hidden relative">
                <div className="absolute top-8 left-8 z-[1000] bg-white/90 backdrop-blur shadow-lg p-4 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-2 mb-1">
                        <MapIcon className="text-primary" size={20} />
                        <h4 className="font-bold">Real-Time Tracker</h4>
                    </div>
                    <p className="text-[10px] text-gray-500">Displaying {Object.keys(liveLocations).length} active nodes</p>
                </div>

                <MapContainer {...({ center: [26.1158, 91.7086], zoom: 7 } as any)} style={{ height: '100%', width: '100%', borderRadius: '20px' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    {Object.values(liveLocations).map((loc) => (
                        <Marker key={loc.userId} position={[loc.latitude, loc.longitude]}>
                            <Popup>
                                <div className="p-2">
                                    <p className="font-bold text-primary">{loc.name}</p>
                                    <p className="text-[10px] text-gray-400">Last updated: {new Date(loc.timestamp).toLocaleTimeString()}</p>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            {/* User List */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                    <div className="flex items-center gap-2">
                        <Users className="text-primary" size={20} />
                        <h4 className="font-bold text-lg">Personnel Directory</h4>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20" placeholder="Search by name or district..." />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] uppercase tracking-widest text-gray-400 font-bold border-b border-gray-50">
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Email</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Last Coordinates</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {users.map((u) => (
                                <tr key={u._id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">
                                                {u.name[0]}
                                            </div>
                                            <span className="font-bold text-gray-900">{u.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase ${u.role === 'admin' ? 'bg-danger/10 text-danger' :
                                            'bg-primary/10 text-primary'
                                            }`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{u.email}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-2 h-2 rounded-full ${liveLocations[u._id] ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-gray-300'}`}></span>
                                            <span className="text-xs font-bold text-gray-700">{liveLocations[u._id] ? 'Online' : 'Offline'}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-mono text-gray-400">
                                        {liveLocations[u._id] ? `${liveLocations[u._id].latitude.toFixed(4)}, ${liveLocations[u._id].longitude.toFixed(4)}` : 'N/A'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Admin;
