import React from 'react';
import { BookOpen, Play, CheckCircle, Info, ChevronRight, Languages, Heart, Shield } from 'lucide-react';

const HealthInfo: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto p-8">
            <div className="flex justify-between items-center mb-16 px-4">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">Health <span className="text-primary italic">Education</span></h1>
                    <p className="text-sm text-gray-500 italic max-w-md leading-relaxed font-light">
                        Multilingual hygiene awareness and safe water practices for community health workers and families.
                    </p>
                </div>
                <div className="flex gap-2 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                    <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg">
                        <Languages size={14} /> Assamese
                    </button>
                    <button className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-900">Bodo</button>
                    <button className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-900">English</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-3 space-y-12">
                    <section>
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><Play size={20} fill="currentColor" /></div>
                            Hygiene Awareness Videos
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[1, 2].map(i => (
                                <div key={i} className="group cursor-pointer">
                                    <div className="aspect-video bg-gray-200 rounded-3xl mb-4 relative overflow-hidden flex items-center justify-center border border-gray-100">
                                        <img src={`https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80`} alt="Hygiene" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500" />
                                        <div className="relative z-10 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                                            <Play size={24} className="text-primary ml-1" />
                                        </div>
                                    </div>
                                    <h4 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">Safe Water Storage Techniques</h4>
                                    <p className="text-xs text-gray-400 uppercase font-black tracking-widest">Village Health Series • 08:42 mins</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center text-accent"><Heart size={20} /></div>
                            Safe Water Practices
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: "Boil Your Water", desc: "Always boil water for at least 1 minute before drinking." },
                                { title: "Chlorine Tablets", desc: "Use 1 tablet per 20 liters of turbid water. Wait 30 mins." },
                                { title: "Hand Washing", desc: "Wash with soap for 20 seconds before handling food." },
                            ].map((card, i) => (
                                <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-50 shadow-sm hover:translate-y-[-5px] transition-all">
                                    <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center mb-6">
                                        <CheckCircle size={24} />
                                    </div>
                                    <h4 className="font-bold text-lg mb-2">{card.title}</h4>
                                    <p className="text-sm text-gray-500 leading-relaxed font-light">{card.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-primary-dark text-white p-12 rounded-[3rem] relative overflow-hidden">
                        <div className="relative z-10 max-w-2xl">
                            <h3 className="text-3xl font-black mb-6 uppercase tracking-tight">Symptom Awareness Guide</h3>
                            <div className="space-y-4">
                                {[
                                    { d: "Cholera", s: "Sudden onset of watery diarrhea, vomiting, rapid dehydration." },
                                    { d: "Hepatitis A", s: "Yellowing of skin/eyes (jaundice), fever, loss of appetite." },
                                    { d: "Typhoid", s: "Sustained high fever, headache, stomach pain, constipation/diarrhea." },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                        <div className="font-black text-accent mono text-xl w-8 shrink-0">0{i + 1}</div>
                                        <div>
                                            <h4 className="font-bold text-lg text-accent leading-none mb-1">{item.d}</h4>
                                            <p className="text-sm text-white/60 font-light italic">{item.s}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="absolute top-1/2 right-12 -translate-y-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
                    </section>
                </div>

                {/* Sidebar / Schedule */}
                <div className="space-y-8">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                            <Info size={16} /> Vaccination Schedule
                        </h4>
                        <div className="space-y-6">
                            {[
                                { age: "Infants", vax: "Rotavirus", status: "Critical" },
                                { age: "Children", vax: "Hepatitis A", status: "Advised" },
                                { age: "Community", vax: "Cholera Oral", status: "Campaign" },
                            ].map((v, i) => (
                                <div key={i} className="border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                                    <p className="text-[10px] font-black uppercase text-primary mb-1 tracking-widest">{v.age}</p>
                                    <h5 className="font-bold text-gray-800">{v.vax}</h5>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase italic mt-1">{v.status}</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-8 bg-gray-50 text-gray-600 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-100 transition-all">
                            Download Full PDF <ChevronRight size={14} />
                        </button>
                    </div>

                    <div className="bg-accent/10 p-8 rounded-3xl border border-accent/20">
                        <Shield className="text-accent mb-4" size={32} />
                        <h4 className="font-bold text-primary-dark mb-2 leading-tight text-lg">Report Suspected Contamination</h4>
                        <p className="text-xs text-primary-dark/60 italic mb-6 leading-relaxed">If you notice water quality changes in your village, contact your local ASHA worker or report via SMS.</p>
                        <button className="bg-primary-dark text-white w-full py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all">
                            Report Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HealthInfo;
