import React from 'react';

const Privacy: React.FC = () => {
    return (
        <div className="p-20 text-center max-w-4xl mx-auto">
            <h1 className="text-4xl font-black mb-8">Data Privacy & Security</h1>
            <div className="text-left bg-white p-12 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-bold">DPDPA 2023 Compliance</h3>
                <p className="text-gray-500 font-light leading-relaxed">
                    All patient data is anonymized before AI processing. We use industry-standard TLS 1.3 encryption
                    and maintain strict data retention policies in accordance with Indian Digital Personal Data
                    Protection Act 2023.
                </p>
            </div>
        </div>
    );
};

export default Privacy;
