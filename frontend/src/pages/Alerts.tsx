import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, MapPin, Clock, CheckCircle, Search, Filter, Upload, Navigation } from 'lucide-react';

const mockAlerts = [
    { id: 1, severity: 'HIGH', title: 'Turbidity Spike', location: 'Dhemaji', desc: 'IoT Sensor HP-042 shows 18.4 NTU. Suspected water contamination.', time: '10 mins ago' },
    { id: 2, severity: 'MEDIUM', title: 'Diarrhea Clusters', location: 'Majuli', desc: '5 cases reported by ASHA Meena Basumatary.', time: '45 mins ago' },
    { id: 3, severity: 'HIGH', title: 'Cholera Warning', location: 'Lakhimpur', desc: 'AI confidence 89% for imminent outbreak.', time: '1 hour ago' },
    { id: 4, severity: 'LOW', title: 'pH Deviation', location: 'Jorhat', desc: 'Minor pH drop (6.4) in Subansiri river sampling point.', time: '3 hours ago' },
];

const Alerts: React.FC = () => {
    const [filter, setFilter] = useState('All');

    return (
        <div className="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left Panel: Active Feed */}
            <div className="lg:col-span-3 space-y-8">
                <div className="flex justify-between items-end">
                    <div>
                        <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Active Alert <span className="text-primary">Feed</span></h2>
                        <p className="text-sm text-gray-500 italic font-light">Real-time emergency dispatch log for North East health blocks.</p>
                    </div>
                    <div className="flex bg-white border border-gray-100 p-1 rounded-xl">
                        {['All', 'High', 'Medium'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === f ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <AnimatePresence>
                        {mockAlerts.filter(a => filter === 'All' || a.severity === filter.toUpperCase()).map((alert) => (
                            <motion.div
                                key={alert.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className={`flex gap-6 bg-white p-6 rounded-3xl border-l-[6px] shadow-sm transition-all hover:shadow-md ${alert.severity === 'HIGH' ? 'border-danger' :
                                        alert.severity === 'MEDIUM' ? 'border-accent' : 'border-primary'
                                    }`}
                            >
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${alert.severity === 'HIGH' ? 'bg-danger/10 text-danger' :
                                        alert.severity === 'MEDIUM' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'
                                    }`}>
                                    <AlertTriangle size={28} />
                                </div>
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h4 className="font-bold text-lg">{alert.title}</h4>
                                            <div className="flex items-center gap-4 mt-1">
                                                <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-gray-400">
                                                    <MapPin size={12} /> {alert.location}
                                                </span>
                                                <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-gray-400">
                                                    <Clock size={12} /> {alert.time}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 font-light leading-relaxed mb-6">{alert.desc}</p>
                                    <div className="flex gap-3">
                                        <button className="bg-primary-dark text-white px-5 py-2 rounded-lg text-xs font-bold hover:bg-black transition-all">
                                            Acknowledge
                                        </button>
                                        <button className="bg-gray-100 text-gray-600 px-5 py-2 rounded-lg text-xs font-bold hover:bg-gray-200 transition-all">
                                            View Source
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Right Panel: Report Form */}
            <div className="lg:col-span-2">
                <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-xl sticky top-32">
                    <h3 className="text-xl font-bold mb-2">Report a Case</h3>
                    <p className="text-sm text-gray-500 mb-8 italic">Manual field report for ASHA workers & health volunteers.</p>

                    <form className="space-y-6">
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Reporter Name</label>
                                    <input type="text" className="w-full bg-background border-none rounded-xl p-3 text-sm focus:ring-2 ring-primary/20" placeholder="e.g. Meena B." />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">District</label>
                                    <select className="w-full bg-background border-none rounded-xl p-3 text-sm focus:ring-2 ring-primary/20">
                                        <option>Dhemaji</option>
                                        <option>Majuli</option>
                                        <option>Lakhimpur</option>
                                        <option>Jorhat</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Case Coordinates</label>
                                <div className="flex gap-2">
                                    <input type="text" className="flex-grow bg-background border-none rounded-xl p-3 text-sm" placeholder="Click to detect GPS" disabled />
                                    <button type="button" className="bg-primary/10 text-primary p-3 rounded-xl hover:bg-primary/20">
                                        <Navigation size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Symptom Cluster</label>
                                <select className="w-full bg-background border-none rounded-xl p-3 text-sm">
                                    <option>Acute Watery Diarrhea</option>
                                    <option>Vomiting & Fever</option>
                                    <option>Jaundice (Hepatitis A)</option>
                                    <option>Abdominal Cramps</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Number of Cases</label>
                                    <input type="number" className="w-full bg-background border-none rounded-xl p-3 text-sm" placeholder="0" />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Photo Upload</label>
                                    <button type="button" className="w-full bg-background border-2 border-dashed border-gray-200 rounded-xl p-2.5 text-xs text-gray-400 flex items-center justify-center gap-2">
                                        <Upload size={14} /> Test Strip
                                    </button>
                                </div>
                            </div>
                        </div>

                        <button className="w-full bg-danger text-white py-4 rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-danger/20 hover:scale-[1.02] active:scale-95 transition-all">
                            Submit Urgent Report
                        </button>

                        <div className="p-4 bg-primary/5 rounded-xl flex gap-3 italic text-[11px] text-primary/70 leading-relaxed">
                            <CheckCircle size={16} className="shrink-0" />
                            Submitting this form triggers an instant SMS bypass to the District Health Officer.
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Alerts;
