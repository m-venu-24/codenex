import React from 'react';

const About: React.FC = () => {
    return (
        <div className="p-20 text-center max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">About Our Mission</h1>
            <p className="text-gray-600 leading-relaxed italic">
                ArogyaNet was founded in 2021 to bridge the health gap in rural Northeast India.
                Our platform combines ground-level ASHA fieldwork with satellite and IoT data
                to predict and prevent water-borne epidemics before they start.
            </p>
        </div>
    );
};

export default About;
