
import React from 'react';

const History: React.FC = () => {
    return (
        <section id="history" className="mb-16">
            <h2 className="text-3xl font-bold text-[#6B1C23] mb-6 pb-2 border-b-4 border-[#6B1C23]">チームの歴史</h2>
            <div className="bg-gray-100 p-6 md:p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-[#6B1C23] mb-2">📅 昭和32年（1957年）4月</h3>
                <p><strong>早稲田ジュニア設立</strong></p>
                <p>それ以来、野球を愛する少年たちを育成し、65年以上の歴史を重ねてきました！</p>
                
                <div className="mt-8 p-6 bg-white rounded-lg border-l-4 border-[#6B1C23]">
                    <p className="font-bold">長い伝統</p>
                    <p className="mt-2">早稲田ジュニアは1957年の設立以来、「感謝と思いやり」の精神を大切にし、数多くの優秀な少年野球選手を育ててきました。技術の向上だけでなく、人格形成も重視し、感謝の心と思いやりの心を持つ立派な少年の育成を目指しています。</p>
                </div>
            </div>
        </section>
    );
};

export default History;
