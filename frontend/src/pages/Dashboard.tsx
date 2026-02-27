import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
    Activity, Droplets, Radio, Users,
    TrendingUp, TrendingDown, Zap
} from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';

const districtData = [
    { name: 'Dhemaji', cases: 45, risk: 74, color: '#e63946' },
    { name: 'Lakhimpur', cases: 32, risk: 58, color: '#f5a623' },
    { name: 'Majuli', cases: 12, risk: 30, color: '#0a7e6e' },
    { name: 'Jorhat', cases: 28, risk: 45, color: '#f5a623' },
    { name: 'Golaghat', cases: 8, risk: 15, color: '#0a7e6e' },
    { name: 'Sivasagar', cases: 15, risk: 25, color: '#0a7e6e' },
    { name: 'Chirang', cases: 54, risk: 82, color: '#e63946' },
];

const weeklyTrend = [
    { day: 'Mon', cases: 40 },
    { day: 'Tue', cases: 30 },
    { day: 'Wed', cases: 55 },
    { day: 'Thu', cases: 48 },
    { day: 'Fri', cases: 70 },
    { day: 'Sat', cases: 65 },
    { day: 'Sun', cases: 80 },
];

const Dashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Overview');

    return (
        <div className="p-8 max-w-[1600px] mx-auto">
            {/* Top row KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                    { label: 'Active Cases Today', value: '184', trend: '+12%', icon: Activity, color: 'text-danger', bg: 'bg-danger/10' },
                    { label: 'Water Sources Flagged', value: '24', trend: '-2%', icon: Droplets, color: 'text-accent', bg: 'bg-accent/10' },
                    { label: 'IoT Sensors Online', value: '1,204/1,240', trend: '97.1%', icon: Radio, color: 'text-primary', bg: 'bg-primary/10' },
                    { label: 'ASHA Reports (24h)', value: '62', trend: '+5', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
                ].map((kpi, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{kpi.label}</p>
                            <h3 className="text-3xl font-black mono text-gray-900">{kpi.value}</h3>
                            <p className={`text-xs font-bold mt-2 flex items-center gap-1 ${kpi.trend.includes('+') ? 'text-danger' : 'text-primary'}`}>
                                {kpi.trend.includes('+') ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {kpi.trend} vs last week
                            </p>
                        </div>
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${kpi.bg} ${kpi.color}`}>
                            <kpi.icon size={28} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Tab Switcher */}
            <div className="flex gap-4 mb-8 bg-gray-100 p-1.5 rounded-xl w-fit">
                {['Overview', 'Water Quality', 'Disease Tracker', 'AI Predictions'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === tab ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left column (Charts) */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-8">
                            <h4 className="text-xl font-bold">Weekly Case Trend</h4>
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Last 7 Days (NE Regions)</div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={weeklyTrend}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                        cursor={{ fill: '#f9fafb' }}
                                    />
                                    <Bar dataKey="cases" fill="#0a7e6e" radius={[6, 6, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 h-full min-h-[400px]">
                            <h4 className="text-lg font-bold mb-4 px-4">NE India Hotspot Map</h4>
                            <div className="h-[calc(100%-3rem)]">
                                <InteractiveMap />
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                            <h4 className="text-lg font-bold mb-6">Intervention Tracker</h4>
                            <div className="space-y-6">
                                {[
                                    { label: 'ORS Kits Distributed', current: 850, total: 1000, color: 'bg-blue-500' },
                                    { label: 'Chlorine Tablets Sent', current: 4200, total: 5000, color: 'bg-teal-500' },
                                    { label: 'Medical Camps Deployed', current: 12, total: 15, color: 'bg-purple-500' },
                                ].map((item, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-xs font-bold mb-2">
                                            <span>{item.label}</span>
                                            <span>{((item.current / item.total) * 100).toFixed(0)}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                            <div className={`${item.color} h-full`} style={{ width: `${(item.current / item.total) * 100}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right column (AI & Status) */}
                <div className="space-y-8">
                    <div className="bg-primary-dark text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 text-accent mb-4">
                                <Zap size={20} fill="currentColor" />
                                <span className="text-xs font-bold uppercase tracking-[0.2em]">AI Predictor Engine</span>
                            </div>
                            <h4 className="text-3xl font-black mb-1">Dhemaji District</h4>
                            <p className="text-white/60 text-sm mb-8 font-light italic">Probability of Cholera Outbreak (Next 5 Days)</p>

                            <div className="flex items-baseline gap-2 mb-8">
                                <span className="text-6xl font-black text-accent mono">74%</span>
                                <span className="text-white/40 font-bold uppercase text-[10px] tracking-widest">High Risk</span>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center bg-white/5 border border-white/10 p-4 rounded-xl">
                                    <span className="text-sm text-white/70">Model Confidence</span>
                                    <span className="text-sm font-bold">89%</span>
                                </div>
                                <div className="flex justify-between items-center bg-white/5 border border-white/10 p-4 rounded-xl">
                                    <span className="text-sm text-white/70">Trigger Factor</span>
                                    <span className="text-xs font-bold uppercase bg-danger/20 text-danger-light px-2 py-0.5 rounded italic">Rainfall Spike</span>
                                </div>
                            </div>

                            <button className="w-full bg-accent text-primary-dark py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-all">
                                Acknowledge & Dispatch
                            </button>
                        </div>
                        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent/10 blur-[100px] rounded-full"></div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <Droplets className="text-primary" size={20} />
                            Water Quality Gauges
                        </h4>
                        <div className="space-y-6">
                            {[
                                { label: 'pH Level', value: '6.2', status: 'Warning', color: 'text-accent', progress: 62 },
                                { label: 'Turbidity (NTU)', value: '18.4', status: 'Danger', color: 'text-danger', progress: 85 },
                                { label: 'E. Coli (CFU/ml)', value: '220', status: 'Critical', color: 'text-danger', progress: 95 },
                                { label: 'Temperature (°C)', value: '28.4', status: 'Normal', color: 'text-primary', progress: 45 },
                            ].map((gauge, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="flex-1">
                                        <div className="flex justify-between text-xs font-bold mb-1 uppercase tracking-tight">
                                            <span>{gauge.label}</span>
                                            <span className={gauge.color}>{gauge.status}: {gauge.value}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                            <div className={`h-full ${gauge.color.replace('text', 'bg')}`} style={{ width: `${gauge.progress}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* WebSocket Status */}
            <div className="mt-12 flex justify-between items-center text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    WebSocket: Connected
                </div>
                <div>Data Refreshed 12 seconds ago</div>
                <div>System Version 1.2.0-NE</div>
            </div>
        </div>
    );
};

export default Dashboard;
