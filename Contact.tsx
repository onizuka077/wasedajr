
import React from 'react';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="mb-16">
            <h2 className="text-3xl font-bold text-[#6B1C23] mb-6 pb-2 border-b-4 border-[#6B1C23]">お問い合わせ</h2>
            <div className="bg-gray-100 p-6 md:p-8 rounded-lg shadow-md">
                <div className="space-y-3 text-lg">
                    <p>📧 <strong>メールアドレス：</strong> <a href="mailto:waseda.jr@ezweb.ne.jp" className="text-[#6B1C23] font-bold hover:underline">waseda.jr@ezweb.ne.jp</a></p>
                    <p>📱 <strong>電話番号：</strong> <a href="tel:090-4918-4310" className="text-[#6B1C23] font-bold hover:underline">090-4918-4310</a></p>
                    <div>
                        <p>📍 <strong>主な活動場所：</strong></p>
                        <ul className="list-disc list-inside ml-6 mt-1">
                            <li>早稲田小学校</li>
                            <li>戸山公園子供広場</li>
                        </ul>
                    </div>
                    <p className="pt-2">👤 <strong>代表者：</strong>鈴木 孝夫</p>
                </div>
                <div className="mt-8 pt-6 border-t-2 border-gray-300">
                    <p className="leading-relaxed">
                        保護者の方、お子様のご見学・体験練習を随時受け付けております！<br />
                        「楽しい野球体験＆親子でキャッチボール」も定期開催中です。ぜひご参加ください！
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
