import React from 'react';

const Contact: React.FC = () => {
    return (
        <div className="p-20 text-center max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 uppercase tracking-tighter">Emergency Contact</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-primary mb-2 uppercase text-xs tracking-widest">General Helpline</h3>
                    <p className="text-2xl font-black mono text-gray-900">1800-419-1020</p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-accent mb-2 uppercase text-xs tracking-widest">Office HQ</h3>
                    <p className="text-lg font-bold text-gray-900">Guwahati, Assam</p>
                </div>
            </div>
        </div>
    );
};

export default Contact;
