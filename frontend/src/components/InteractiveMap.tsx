import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, Maximize2, Activity } from 'lucide-react';

interface Hotspot {
    id: string;
    lat: number;
    lng: number;
    name: string;
    cases: number;
    status: 'red' | 'orange' | 'green';
}

interface StateData {
    id: string;
    name: string;
    risk: 'danger' | 'medium' | 'low';
    cases: number;
    path: string;
}

const NE_STATES: StateData[] = [
    {
        id: 'AS',
        name: 'Assam',
        risk: 'danger',
        cases: 452,
        path: "M 220,180 L 280,180 L 320,200 L 350,220 L 360,250 L 320,280 L 280,290 L 240,280 L 220,260 L 200,240 L 180,220 L 200,190 Z"
    },
    {
        id: 'AP',
        name: 'Arunachal Pradesh',
        risk: 'low',
        cases: 12,
        path: "M 220,180 L 250,150 L 300,120 L 380,100 L 420,120 L 450,160 L 420,200 L 380,210 L 320,200 L 280,180 Z"
    },
    {
        id: 'ML',
        name: 'Meghalaya',
        risk: 'medium',
        cases: 128,
        path: "M 220,260 L 280,260 L 280,290 L 220,290 Z"
    },
    {
        id: 'NL',
        name: 'Nagaland',
        risk: 'low',
        cases: 34,
        path: "M 360,250 L 400,240 L 420,270 L 380,290 L 360,280 Z"
    },
    {
        id: 'MN',
        name: 'Manipur',
        risk: 'medium',
        cases: 89,
        path: "M 360,280 L 380,290 L 390,340 L 350,340 L 340,310 Z"
    },
    {
        id: 'MZ',
        name: 'Mizoram',
        risk: 'low',
        cases: 23,
        path: "M 340,310 L 350,340 L 340,390 L 310,380 L 310,340 Z"
    },
    {
        id: 'TR',
        name: 'Tripura',
        risk: 'medium',
        cases: 67,
        path: "M 280,290 L 310,290 L 310,340 L 280,340 Z"
    },
    {
        id: 'SK',
        name: 'Sikkim',
        risk: 'low',
        cases: 5,
        path: "M 150,150 L 180,150 L 180,180 L 150,180 Z"
    }
];

const HOTSPOTS: Hotspot[] = [
    { id: 'h1', lat: 250, lng: 220, name: 'Dhemaji', cases: 45, status: 'red' },
    { id: 'h2', lat: 330, lng: 240, name: 'Majuli', cases: 32, status: 'red' },
    { id: 'h3', lat: 240, lng: 275, name: 'Shillong', cases: 28, status: 'orange' },
    { id: 'h4', lat: 310, lng: 320, name: 'Agartala', cases: 15, status: 'orange' },
    { id: 'h5', lat: 370, lng: 260, name: 'Kohima', cases: 12, status: 'green' },
];

const InteractiveMap: React.FC = () => {
    const [scale, setScale] = useState(1);
    const [selectedState, setSelectedState] = useState<StateData | null>(null);
    const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);

    const handleZoomIn = () => setScale(prev => Math.min(prev + 0.5, 4));
    const handleZoomOut = () => setScale(prev => Math.max(prev - 0.5, 1));
    const handleReset = () => {
        setScale(1);
        setSelectedState(null);
    };

    const getRiskColor = (risk: string) => {
        switch (risk) {
            case 'danger': return '#ef4444'; // Red
            case 'medium': return '#f97316'; // Orange
            case 'low': return '#22c55e';    // Green
            default: return '#94a3b8';
        }
    };

    return (
        <div className="relative w-full h-[600px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 group">
            {/* Control Panel */}
            <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
                <button
                    onClick={handleZoomIn}
                    className="p-3 bg-white/80 backdrop-blur-md rounded-xl shadow-lg hover:bg-primary hover:text-white transition-all border border-gray-100"
                    title="Zoom In"
                >
                    <ZoomIn size={20} />
                </button>
                <button
                    onClick={handleZoomOut}
                    className="p-3 bg-white/80 backdrop-blur-md rounded-xl shadow-lg hover:bg-primary hover:text-white transition-all border border-gray-100"
                    title="Zoom Out"
                >
                    <ZoomOut size={20} />
                </button>
                <button
                    onClick={handleReset}
                    className="p-3 bg-white/80 backdrop-blur-md rounded-xl shadow-lg hover:bg-primary hover:text-white transition-all border border-gray-100"
                    title="Reset View"
                >
                    <Maximize2 size={20} />
                </button>
            </div>

            {/* Title Overlay */}
            <div className="absolute top-6 right-6 z-20 text-right">
                <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">Regional Monitoring</h3>
                <p className="text-xl font-bold">Northeast India Hotspots</p>
                <div className="flex items-center gap-2 justify-end mt-2">
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-danger/10 text-danger text-[10px] font-bold border border-danger/20">
                        <Activity size={10} className="animate-pulse" /> LIVE
                    </div>
                </div>
            </div>

            {/* Map Container */}
            <div className="w-full h-full cursor-grab active:cursor-grabbing">
                <motion.svg
                    viewBox="0 0 600 500"
                    className="w-full h-full"
                    animate={{ scale }}
                    drag
                    dragConstraints={{ left: -500, right: 500, top: -500, bottom: 500 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                    {/* States */}
                    <g>
                        {NE_STATES.map((state) => (
                            <motion.path
                                key={state.id}
                                d={state.path}
                                fill={getRiskColor(state.risk)}
                                fillOpacity={selectedState?.id === state.id ? 1 : 0.6}
                                stroke="#fff"
                                strokeWidth={2}
                                whileHover={{ fillOpacity: 0.9, scale: 1.01 }}
                                onClick={() => setSelectedState(state)}
                                className="cursor-pointer transition-colors duration-300"
                            />
                        ))}
                    </g>

                    {/* Hotspots (Blinking Dots) */}
                    <g>
                        {HOTSPOTS.map((spot) => (
                            <g key={spot.id}>
                                {/* Outer Wave */}
                                <motion.circle
                                    cx={spot.lat}
                                    cy={spot.lng}
                                    r={10}
                                    fill={spot.status === 'red' ? '#ef4444' : spot.status === 'orange' ? '#f97316' : '#22c55e'}
                                    initial={{ opacity: 0.6, scale: 0.5 }}
                                    animate={{ opacity: 0, scale: 2.5 }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                                />
                                {/* Inner Dot */}
                                <motion.circle
                                    cx={spot.lat}
                                    cy={spot.lng}
                                    r={4}
                                    fill={spot.status === 'red' ? '#ef4444' : spot.status === 'orange' ? '#f97316' : '#22c55e'}
                                    stroke="#fff"
                                    strokeWidth={1.5}
                                    onHoverStart={() => setHoveredHotspot(spot)}
                                    onHoverEnd={() => setHoveredHotspot(null)}
                                    className="cursor-help"
                                />
                            </g>
                        ))}
                    </g>
                </motion.svg>
            </div>

            {/* Info Overlays */}
            <AnimatePresence>
                {selectedState && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="absolute bottom-6 right-6 z-30 bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-gray-100 max-w-xs"
                    >
                        <h4 className="text-2xl font-black mb-1">{selectedState.name}</h4>
                        <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 ${selectedState.risk === 'danger' ? 'bg-danger/10 text-danger' :
                                selectedState.risk === 'medium' ? 'bg-orange-500/10 text-orange-500' :
                                    'bg-success/10 text-success'
                            }`}>
                            {selectedState.risk} Risk Zone
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-[10px] uppercase font-bold text-gray-400 leading-none mb-1">Total Cases</p>
                                <p className="text-xl font-black text-gray-900">{selectedState.cases}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-bold text-gray-400 leading-none mb-1">Trend</p>
                                <p className="text-xl font-black text-danger">↑ 12%</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setSelectedState(null)}
                            className="w-full mt-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-bold transition-colors"
                        >
                            CLOSE DETAILS
                        </button>
                    </motion.div>
                )}

                {hoveredHotspot && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute p-4 bg-gray-900/90 backdrop-blur-md text-white rounded-2xl shadow-2xl pointer-events-none z-40"
                        style={{
                            left: hoveredHotspot.lat + 20,
                            top: hoveredHotspot.lng - 60
                        }}
                    >
                        <p className="text-xs font-bold uppercase tracking-widest text-accent opacity-80 mb-1">Local Outbreak</p>
                        <p className="text-lg font-black">{hoveredHotspot.name}</p>
                        <p className="text-sm font-medium text-white/60">{hoveredHotspot.cases} Active Cases</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Legend */}
            <div className="absolute bottom-6 left-6 z-20 flex gap-4 bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-danger"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Danger</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Medium</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-success"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Low</span>
                </div>
            </div>
        </div>
    );
};

export default InteractiveMap;
