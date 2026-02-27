import React from 'react';

const Portal: React.FC = () => {
    return (
        <div className="p-20 text-center max-w-xl mx-auto">
            <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100">
                <h1 className="text-3xl font-black mb-6">Patient Portal</h1>
                <input
                    type="text"
                    placeholder="Health ID / Mobile"
                    className="w-full p-4 bg-background rounded-2xl mb-4 border-none"
                />
                <button className="w-full bg-primary text-white p-4 rounded-2xl font-bold">
                    Login with OTP
                </button>
            </div>
        </div>
    );
};

export default Portal;
