import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MapPin, Radio, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveMap from '../components/InteractiveMap';

const Home: React.FC = () => {
    const [typedText, setTypedText] = useState('');
    const fullText = "Early Warning. Real-time Monitoring. Lives Saved.";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setTypedText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) i = 0;
        }, 150);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 px-6">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-primary/20"
                        >
                            Protecting Rural Northeast India
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
                        >
                            Protecting Rural Lives from <span className="text-primary italic">Water-Borne</span> Diseases
                        </motion.h1>
                        <p className="text-xl text-gray-600 mb-8 h-8 font-light italic">
                            {typedText}<span className="animate-pulse">|</span>
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                            <Link to="/login" className="bg-primary text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">
                                LOGIN <ArrowRight size={20} />
                            </Link>
                            <Link to="/dashboard" className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-xl font-bold hover:bg-primary/5 transition-all">
                                Live Dashboard
                            </Link>
                        </div>
                    </div>

                    <div className="flex-1 relative">
                        <div className="relative z-10 w-full aspect-square bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100/50">
                            <InteractiveMap />
                        </div>

                        {/* Background elements */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-3xl rounded-full -z-10 animate-pulse"></div>
                    </div>
                </div>
            </section>

            {/* KPI Counters */}
            <section className="bg-white py-20 px-6 border-y border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { label: "Villages Monitored", value: "482+", icon: MapPin },
                            { label: "Early Detection Days", value: "5.4", icon: ShieldCheck },
                            { label: "IoT Sensors Online", value: "1,240", icon: Radio },
                            { label: "Districts Covered", value: "12", icon: MapPin },
                        ].map((kpi, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="text-center p-8 rounded-2xl hover:bg-background transition-colors border border-transparent hover:border-gray-100"
                            >
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mx-auto mb-4">
                                    <kpi.icon size={24} />
                                </div>
                                <div className="text-4xl font-bold text-gray-900 mb-2 mono">{kpi.value}</div>
                                <div className="text-xs font-bold uppercase tracking-widest text-gray-500">{kpi.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Emergency Contact Bar */}
            <section className="bg-accent text-primary-dark py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-bounce">
                            <Phone size={32} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold uppercase tracking-tighter">Emergency Help Line</h3>
                            <p className="text-4xl font-black mono tracking-widest">1800-419-1020</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <div className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl flex items-center gap-3">
                            <MessageCircle size={24} />
                            <div>
                                <p className="text-[10px] font-bold uppercase opacity-60 leading-none mb-1">SMS Reporting</p>
                                <p className="font-bold mono">REPORT [Village] to 56767</p>
                            </div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl flex items-center gap-3">
                            <ShieldCheck size={24} />
                            <div>
                                <p className="text-[10px] font-bold uppercase opacity-60 leading-none mb-1">WhatsApp Bot</p>
                                <p className="font-bold mono">+91 94350-XXXXX</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Services Strip */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Comprehensive Health Monitoring Services</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto italic font-light">
                        From ground-level village reporting to cloud-based AI forecasting, we cover every link in the health chain.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { title: "Real-time Dashboards", color: "bg-blue-50 text-blue-600" },
                        { title: "AI Outbreak Prediction", color: "bg-purple-50 text-purple-600" },
                        { title: "Water Quality IoT", color: "bg-emerald-50 text-emerald-600" },
                        { title: "ASHA Workflow Sync", color: "bg-orange-50 text-orange-600" },
                        { title: "SMS Early Warnings", color: "bg-red-50 text-red-600" },
                        { title: "Multilingual Support", color: "bg-indigo-50 text-indigo-600" },
                        { title: "Digital Health Records", color: "bg-teal-50 text-teal-600" },
                        { title: "Epidemic Mapping", color: "bg-rose-50 text-rose-600" },
                    ].map((service, i) => (
                        <div key={i} className={`p-8 rounded-2xl flex flex-col items-center justify-center gap-4 text-center hover:scale-105 transition-all cursor-pointer ${service.color}`}>
                            <div className="w-12 h-12 rounded-full bg-white/50 flex items-center justify-center">
                                <ShieldCheck size={24} />
                            </div>
                            <span className="font-bold text-sm uppercase tracking-tight">{service.title}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
