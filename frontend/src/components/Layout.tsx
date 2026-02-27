import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Activity, Bell, Home, Users, BookOpen, Mail, Shield, MessageSquare, ShieldAlert, LogOut } from 'lucide-react';

const Layout: React.FC = () => {
    const { user, isAuthenticated, logout } = useAuth();
    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* SMS Alert Ticker */}
            <div className="bg-primary-dark text-white py-2 overflow-hidden whitespace-nowrap">
                <div className="animate-marquee inline-block px-4">
                    <span className="mx-4 text-accent uppercase font-bold">ALERT:</span>
                    15 diarrhea cases reported near hand pump HP-042 in Dhemaji.
                    <span className="mx-4 text-accent uppercase font-bold">ALERT:</span>
                    Turbidity spike detected in Brahmaputra at Majuli.
                    <span className="mx-4 text-accent uppercase font-bold">ALERT:</span>
                    AI model flags HIGH RISK (74%) in Lakhimpur.
                </div>
            </div>

            {/* Top Navigation */}
            <nav className="sticky top-0 z-50 bg-white shadow-md px-6 py-4 flex justify-between items-center bg-opacity-90 backdrop-blur-md">
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Activity className="text-primary w-8 h-8" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold leading-none">ArogyaNet</h1>
                        <p className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">Community Health Intelligence</p>
                    </div>
                </div>

                <div className="hidden lg:flex items-center gap-8 text-sm font-semibold uppercase tracking-tight">
                    <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1"><Home size={16} /> Home</Link>
                    <Link to="/dashboard" className="hover:text-primary transition-colors flex items-center gap-1"><Activity size={16} /> Dashboard</Link>
                    <Link to="/alerts" className="hover:text-primary transition-colors flex items-center gap-1"><Bell size={16} /> Alerts</Link>
                    <Link to="/education" className="hover:text-primary transition-colors flex items-center gap-1"><BookOpen size={16} /> Health Info</Link>
                    <Link to="/doctors" className="hover:text-primary transition-colors flex items-center gap-1"><Users size={16} /> Doctors</Link>
                </div>

                <div className="flex items-center gap-4">
                    <div className="bg-danger/10 text-danger px-3 py-1 rounded-full text-xs font-bold border border-danger/20 flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-danger"></span>
                        </span>
                        8 ACTIVE ALERTS
                    </div>
                    {isAuthenticated ? (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-xl border border-primary/10">
                                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
                                    {user?.name[0]}
                                </div>
                                <div className="hidden sm:block">
                                    <p className="text-xs font-bold text-gray-900 leading-none">{user?.name}</p>
                                    <p className="text-[10px] text-primary uppercase font-black tracking-tighter">{user?.role}</p>
                                </div>
                            </div>
                            <button
                                onClick={logout}
                                className="bg-danger/10 text-danger p-2 rounded-xl hover:bg-danger hover:text-white transition-all"
                                title="Log Out"
                            >
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-primary-dark transition-all">
                            LOGIN
                        </Link>
                    )}
                </div>
            </nav>

            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Sidebar Nav (Fixed Right) */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-40 lg:flex hidden">
                <Link to="/" title="Home" className="w-3 h-3 rounded-full bg-primary/20 border-2 border-primary hover:bg-primary transition-all"></Link>
                <Link to="/dashboard" title="Dashboard" className="w-3 h-3 rounded-full bg-primary/20 border-2 border-primary hover:bg-primary transition-all"></Link>
                <Link to="/alerts" title="Alerts" className="w-3 h-3 rounded-full bg-primary/20 border-2 border-primary hover:bg-primary transition-all"></Link>
                <Link to="/admin" title="Admin" className="w-3 h-3 rounded-full bg-primary/20 border-2 border-primary hover:bg-primary transition-all"></Link>
            </div>

            <footer className="bg-primary-dark text-white py-12 px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <Activity className="text-accent w-8 h-8" />
                            <h2 className="text-2xl font-bold text-white">ArogyaNet</h2>
                        </div>
                        <p className="text-gray-300 max-w-md mb-6 font-light leading-relaxed">
                            Advancing community health in Northeast India through real-time IoT monitoring,
                            AI-driven predictive analysis, and seamless ASHA intervention workflows.
                        </p>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                                <MessageSquare size={18} />
                            </div>
                            <div className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                                <Mail size={18} />
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold uppercase text-xs tracking-widest text-accent mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/about" className="hover:text-white transition-colors">About Our Mission</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
                            <li><Link to="/testimonials" className="hover:text-white transition-colors">Community Stories</Link></li>
                            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy & Compliance</Link></li>
                            <li><Link to="/admin" className="hover:text-white transition-colors">Admin Access</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold uppercase text-xs tracking-widest text-accent mb-6">Compliance</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <Shield size={16} /> DPDPA 2023 Compliant
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <ShieldAlert size={16} /> NHM Verified
                            </div>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
                    © 2024 ArogyaNet. Smart Community Health Monitoring & Early Warning System.
                </div>
            </footer>
        </div>
    );
};

export default Layout;
