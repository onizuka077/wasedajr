
import React from 'react';

const honorsData = [
    { year: "2023年", achievement: "都大会準優勝" },
    { year: "2022年", achievement: "新宿区大会優勝" },
    { year: "2021年", achievement: "地区交流大会優勝" },
    { year: "2020年", achievement: "優秀チーム賞" },
    { year: "2019年", achievement: "春季大会第3位" },
    { year: "2015年", achievement: "新宿区大会優勝" },
];

const HonorCard: React.FC<{ year: string; achievement: string }> = ({ year, achievement }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#6B1C23] transition-transform hover:-translate-y-1">
        <h3 className="text-lg font-bold text-[#6B1C23] mb-2">🏆 {year}</h3>
        <p>{achievement}</p>
    </div>
);

const Honors: React.FC = () => {
    return (
        <section id="honors" className="mb-16">
            <h2 className="text-3xl font-bold text-[#6B1C23] mb-6 pb-2 border-b-4 border-[#6B1C23]">実績</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {honorsData.map((honor, index) => (
                    <HonorCard key={index} year={honor.year} achievement={honor.achievement} />
                ))}
            </div>
        </section>
    );
};

export default Honors;
