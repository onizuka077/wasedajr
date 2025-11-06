
import React from 'react';

const Hero: React.FC = () => {
    return (
        <div className="bg-gradient-to-b from-[#6B1C23] to-[#4B0C13] text-white py-16 md:py-24 text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold font-noto-serif">早稲田ジュニアへようこそ！</h2>
                <p className="text-xl md:text-2xl mt-4 opacity-90">感謝と思いやり</p>
            </div>
        </div>
    );
};

export default Hero;
