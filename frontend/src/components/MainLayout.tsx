import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import useLocationTracker from '../hooks/useLocationTracker';
import {
    LayoutDashboard, AlertTriangle, Users, BookOpen,
    LogOut, Shield, Menu, X, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    // Start global location tracking
    useLocationTracker();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Alerts', path: '/alerts', icon: AlertTriangle },
        { name: 'Doctors', path: '/doctors', icon: Users },
        { name: 'Education', path: '/education', icon: BookOpen },
    ];

    if (user?.role === 'admin') {
        navItems.push({ name: 'Admin Panel', path: '/admin', icon: Shield });
    }

    return (
        <div className="min-h-screen bg-[#faf7f2] flex">
            {/* Sidebar (Desktop) */}
            <aside className="hidden lg:flex w-64 bg-primary-dark text-white flex-col fixed inset-y-0 shadow-2xl z-50">
                <div className="p-8">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-primary-dark">
                            <Activity size={20} />
                        </div>
                        <h1 className="text-xl font-black tracking-tighter">ArogyaNet</h1>
                    </div>

                    <nav className="space-y-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${isActive ? 'bg-accent text-primary-dark shadow-lg' : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`
                                }
                            >
                                <item.icon size={20} />
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-8 border-t border-white/5">
                    <div className="flex items-center gap-3 mb-6 bg-white/5 p-3 rounded-2xl">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-bold">
                            {user?.name[0]}
                        </div>
                        <div className="overflow-hidden">
                            <p className="font-bold text-sm truncate">{user?.name}</p>
                            <p className="text-[10px] text-white/40 uppercase tracking-widest">{user?.role}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:text-danger hover:bg-danger/10 transition-all font-bold text-sm"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 lg:ml-64 relative">
                {/* Mobile Header */}
                <header className="lg:hidden bg-primary-dark text-white p-4 flex justify-between items-center sticky top-0 z-[100]">
                    <h1 className="text-xl font-black tracking-tighter">ArogyaNet</h1>
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </header>

                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: -100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            className="fixed inset-0 bg-primary-dark z-[90] p-8 lg:hidden pt-24"
                        >
                            <nav className="space-y-4">
                                {navItems.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center gap-4 text-2xl font-black text-white"
                                    >
                                        <item.icon size={28} />
                                        {item.name}
                                    </NavLink>
                                ))}
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-4 text-2xl font-black text-danger-light pt-8"
                                >
                                    <LogOut size={28} />
                                    Logout
                                </button>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="relative">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
