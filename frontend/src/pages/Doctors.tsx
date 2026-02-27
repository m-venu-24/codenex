import React from 'react';
import { Search, Filter, Calendar, Award, Clock, MapPin, ChevronRight, MessageCircle } from 'lucide-react';

const doctors = [
    { name: "Dr. Arjun Hazarika", spec: "Epidemiologist", qual: "MD, Ph.D", exp: "15 Years", availability: "Available", color: "bg-teal-500", emoji: "👨‍⚕️" },
    { name: "Dr. Priya Devi Bora", spec: "Infectious Diseases", qual: "MD, MPH", exp: "12 Years", availability: "Busy", color: "bg-red-500", emoji: "👩‍⚕️" },
    { name: "Dr. Ngangom Ibomcha", spec: "Environmental Health", qual: "MD, Ph.D", exp: "10 Years", availability: "Available", color: "bg-teal-500", emoji: "👨‍⚕️" },
    { name: "Dr. Manjula Boro", spec: "Microbiologist", qual: "M.Sc, Ph.D", exp: "8 Years", availability: "Available", color: "bg-teal-500", emoji: "👩‍⚕️" },
    { name: "Dr. Biren Gogoi", spec: "General Medicine", qual: "MBBS, MD", exp: "20 Years", availability: "Available", color: "bg-teal-500", emoji: "👨‍⚕️" },
    { name: "Dr. Ritu Saikia", spec: "Pediatrician", qual: "MD (Ped)", exp: "7 Years", availability: "Busy", color: "bg-red-500", emoji: "👩‍⚕️" },
];

const Doctors: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto p-8">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-black uppercase tracking-tight mb-4">Our Medical <span className="text-primary italic text-6xl">Specialists</span></h1>
                <p className="text-gray-500 italic max-w-2xl mx-auto">Expert care for water-borne disease outbreaks and community health monitoring across Northeast India.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-6 mb-12">
                <div className="flex-grow relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input type="text" placeholder="Search by name, specialization, or district..." className="w-full pl-12 pr-6 py-4 rounded-2xl border-none bg-white shadow-sm ring-1 ring-gray-100 focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
                <button className="flex items-center justify-center gap-2 bg-white px-8 py-4 rounded-2xl shadow-sm ring-1 ring-gray-100 font-bold text-gray-600 hover:bg-gray-50 transition-all">
                    <Filter size={18} /> Filter Districts
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {doctors.map((doc, i) => (
                    <div key={i} className="bg-white rounded-[2rem] p-8 border border-gray-50 shadow-sm hover:shadow-xl transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="text-5xl bg-background w-20 h-20 rounded-3xl flex items-center justify-center border border-gray-100 shadow-inner group-hover:scale-110 transition-transform">
                                {doc.emoji}
                            </div>
                            <div className="flex flex-col items-end">
                                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white mb-2 ${doc.availability === 'Available' ? 'bg-primary' : 'bg-red-400'}`}>
                                    {doc.availability}
                                </div>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map(s => <span key={s} className="text-accent text-xs">★</span>)}
                                </div>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold mb-1">{doc.name}</h3>
                        <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4 italic">{doc.spec}</p>

                        <div className="space-y-3 mb-8">
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                                <Award size={16} className="text-gray-400" /> {doc.qual}
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                                <Calendar size={16} className="text-gray-400" /> {doc.exp} Experience
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                                <Clock size={16} className="text-gray-400" /> 10:00 AM - 04:00 PM
                            </div>
                        </div>

                        <button className="w-full bg-primary-dark text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-primary transition-all group-hover:gap-4">
                            Book Teleconsult <ChevronRight size={14} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-20 bg-primary rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between text-white gap-8 overflow-hidden relative">
                <div className="relative z-10">
                    <h2 className="text-3xl font-black mb-4">Are you a Medical Professional?</h2>
                    <p className="text-white/70 italic font-light max-w-xl mb-8">Join the ArogyaNet network to help rural communities in Northeast India. Volunteer or apply for district health officer roles.</p>
                    <button className="bg-accent text-primary-dark px-10 py-4 rounded-xl font-black uppercase tracking-widest text-sm shadow-xl hover:scale-105 transition-all">
                        Join the Network
                    </button>
                </div>
                <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center shrink-0 border border-white/20 animate-pulse relative z-10">
                    <MessageCircle size={80} className="text-white/40" />
                </div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 blur-3xl -translate-y-1/2 translate-x-1/2 rounded-full"></div>
            </div>
        </div>
    );
};

export default Doctors;
