
import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="mb-16">
            <h2 className="text-3xl font-bold text-[#6B1C23] mb-6 pb-2 border-b-4 border-[#6B1C23]">チームについて</h2>
            <div className="bg-gray-100 p-6 md:p-8 rounded-lg shadow-md">
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-[#6B1C23] mb-2">🎯 チームスローガン</h3>
                    <p className="text-xl text-[#6B1C23] font-bold">『感謝と思いやり』</p>
                </div>
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-[#6B1C23] mb-2">📖 チームの紹介</h3>
                    <p className="leading-relaxed">早稲田ジュニアは、早稲田小学校を中心とした近隣の小学生により現在35名の部員が在籍しています。練習は土・日・祝日に早稲田小学校や戸山公園子供広場を中心に新宿区や東京都のグランドも活用しながら活動しています。</p>
                    <p className="mt-4 leading-relaxed">早稲田ジュニアのモットーは『感謝と思いやり』です。各大会での勝利をめざすと共に、野球を通し挨拶や返事の大切さ、仲間や家族等への感謝と思いやりの心を養ってほしいと願い､日々練習に取り組んでいます。</p>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-[#6B1C23] mb-2">👥 チーム情報</h3>
                    <p><strong>代表者名：</strong>鈴木 孝夫</p>
                    <p><strong>登録選手数：</strong>35名</p>
                    <p><strong>募集対象：</strong>小学1～6年生、男女問わず</p>
                </div>
            </div>
        </section>
    );
};

export default About;
