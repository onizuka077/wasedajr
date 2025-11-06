
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-gradient-to-br from-[#4B0C13] to-[#6B1C23] text-white pt-12 pb-8 text-center shadow-lg">
            <div className="max-w-4xl mx-auto mb-8 bg-[#6B1C23] py-8 px-6 md:px-12 shadow-2xl">
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
                    <div className="text-left">
                        <h1 className="text-5xl md:text-6xl font-serif tracking-widest leading-tight text-shadow-md whitespace-nowrap">WASEDA Jr.</h1>
                        <p className="text-2xl md:text-3xl font-serif tracking-widest mt-1 whitespace-nowrap">Baseball Club</p>
                        <p className="text-lg font-serif tracking-widest mt-2 opacity-90">Since 1957</p>
                    </div>
                    <div className="w-24 h-0.5 md:w-0.5 md:h-32 bg-white/30"></div>
                    <div className="text-center">
                        <p className="text-4xl md:text-5xl font-noto-serif font-bold leading-tight tracking-wide text-shadow-md italic">感謝と思いやり</p>
                    </div>
                </div>
            </div>
            <p className="text-xl opacity-90">早稲田少年野球チーム</p>
        </header>
    );
};

export default Header;
