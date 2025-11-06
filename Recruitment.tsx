
import React from 'react';

const Recruitment: React.FC = () => {
    return (
        <section id="recruitment" className="mb-16">
            <div className="bg-gradient-to-br from-[#4B0C13] to-[#6B1C23] text-white p-8 md:p-12 rounded-lg text-center shadow-xl">
                <h2 className="text-3xl md:text-4xl font-bold text-white border-none pb-0 mb-2">部員募集中！</h2>
                <p className="text-lg mb-6">野球が好きな仲間を募集しています！</p>
                
                <div className="bg-white/20 p-6 rounded-lg text-left mt-6">
                    <h3 className="text-xl font-bold mb-3">📋 募集対象</h3>
                    <ul className="list-disc list-inside space-y-1">
                        <li><strong>学年：</strong>小学1～6年生</li>
                        <li><strong>性別：</strong>男女問わず</li>
                        <li><strong>経験：</strong>野球経験は不要です。未経験者も大歓迎！</li>
                        <li><strong>精神：</strong>チームワークを大切にし、感謝と思いやりを学ぶ意欲のある方</li>
                    </ul>

                    <h3 className="text-xl font-bold mt-6 mb-3">⏰ 練習時間</h3>
                    <ul className="list-disc list-inside space-y-1">
                        <li>毎週土曜日・日曜日・祝日</li>
                        <li>定期的に「楽しい野球体験＆親子でキャッチボール」を開催</li>
                    </ul>

                    <h3 className="text-xl font-bold mt-6 mb-3">📍 主な活動場所</h3>
                    <ul className="list-disc list-inside space-y-1">
                        <li>早稲田小学校</li>
                        <li>戸山公園子供広場</li>
                        <li>新宿区および東京都内のグランド</li>
                    </ul>

                    <h3 className="text-xl font-bold mt-6 mb-3">🎯 育成方針</h3>
                    <p>野球を通じて、お子様の以下の力を育みます：</p>
                    <ul className="list-disc list-inside space-y-1 mt-2">
                        <li>挨拶と返事の大切さ</li>
                        <li>仲間や家族への感謝の心</li>
                        <li>思いやりの心</li>
                        <li>チームワーク</li>
                    </ul>
                </div>

                <a href="#contact" onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }} className="inline-block bg-white text-[#6B1C23] px-8 py-3 rounded-lg font-bold mt-8 transition-transform hover:scale-105">
                    お問い合わせはこちら →
                </a>
                <p className="mt-4 text-sm opacity-90">体験練習も随時受付中！部員・スタッフ一同お待ちしています！</p>
            </div>
        </section>
    );
};

export default Recruitment;
