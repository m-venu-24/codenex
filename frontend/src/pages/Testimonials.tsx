import React from 'react';

const Testimonials: React.FC = () => {
    return (
        <div className="p-20 text-center max-w-6xl mx-auto">
            <h1 className="text-4xl font-black mb-16 uppercase tracking-tighter">
                Community <span className="text-primary italic">Impact</span>
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="bg-white p-10 rounded-[2.5rem] border border-gray-100 italic text-gray-600 shadow-sm"
                    >
                        "ArogyaNet alerted us of the pond contamination 4 days before the first cholera symptom appeared. It saved our village children."
                        <div className="mt-8 font-bold text-gray-900 not-italic uppercase text-xs tracking-widest text-primary">
                            — Village Leader, Dhemaji
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;
