
import React from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PhotoGallery from './components/PhotoGallery';
import About from './components/About';
import History from './components/History';
import Honors from './components/Honors';
import Recruitment from './components/Recruitment';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
    const navItems = [
        { href: "#gallery", label: "活動写真" },
        { href: "#about", label: "チームについて" },
        { href: "#history", label: "チームの歴史" },
        { href: "#honors", label: "実績" },
        { href: "#recruitment", label: "部員募集" },
        { href: "#contact", label: "お問い合わせ" },
    ];

    return (
        <div className="bg-gray-50 text-gray-800">
            <Header />
            <Navigation navItems={navItems} />
            <main>
                <Hero />
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <PhotoGallery />
                    <About />
                    <History />
                    <Honors />
                    <Recruitment />
                    <Contact />
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
