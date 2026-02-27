import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { ShieldAlert, Mail, Lock, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminLogin: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (data.success) {
                if (data.user.role !== 'admin') {
                    setError('Access Denied: Not an Administrator account.');
                    return;
                }
                login(data.token, data.user);
                navigate('/admin');
            } else {
                setError(data.message || 'Invalid admin credentials');
            }
        } catch (err) {
            setError('Secure portal connection failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#0f172a] p-4 font-inter text-gray-100">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full"
            >
                <div className="bg-[#1e293b] rounded-[2rem] shadow-2xl overflow-hidden border border-white/10">
                    <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-10 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.8),transparent)]"></div>
                        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
                            <ShieldAlert size={40} className="text-white" />
                        </div>
                        <h2 className="text-4xl font-black tracking-tighter text-white">Central Admin</h2>
                        <p className="text-indigo-100/60 text-sm mt-2 uppercase tracking-[0.2em] font-bold">Secure Access Portal</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-10 space-y-8">
                        {error && (
                            <motion.div
                                initial={{ x: -10 }}
                                animate={{ x: 0 }}
                                className="bg-red-500/10 border border-red-500/20 text-red-400 p-5 rounded-2xl flex items-center gap-4 text-sm font-bold"
                            >
                                <AlertCircle size={20} />
                                {error}
                            </motion.div>
                        )}

                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-indigo-400/80 ml-2">Administrator Email</label>
                            <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors">
                                    <Mail size={20} />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-14 pr-6 py-5 bg-[#0f172a] border border-white/5 rounded-[1.25rem] focus:border-indigo-500/50 outline-none transition-all placeholder:text-gray-600 text-lg"
                                    placeholder="admin@arogyanet.sys"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-indigo-400/80 ml-2">Secure Passcode</label>
                            <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors">
                                    <Lock size={20} />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-14 pr-6 py-5 bg-[#0f172a] border border-white/5 rounded-[1.25rem] focus:border-indigo-500/50 outline-none transition-all placeholder:text-gray-600 text-lg"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white py-5 rounded-[1.25rem] font-black uppercase tracking-[0.1em] text-sm hover:bg-indigo-500 active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-[0_20px_40px_-10px_rgba(79,70,229,0.3)] disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Authorize Login'}
                        </button>
                    </form>
                </div>
                <div className="mt-8 text-center">
                    <Link to="/login" className="text-gray-500 hover:text-white transition-colors flex items-center justify-center gap-2 font-bold text-sm">
                        <ArrowLeft size={16} /> Standard User Portal
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
