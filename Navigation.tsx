
import React from 'react';

interface NavItem {
    href: string;
    label: string;
}

interface NavigationProps {
    navItems: NavItem[];
}

const Navigation: React.FC<NavigationProps> = ({ navItems }) => {
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <nav className="bg-[#6B1C23] py-3 sticky top-0 z-50 shadow-md">
            <ul className="flex justify-center items-center flex-wrap gap-x-4 gap-y-2 md:gap-x-8 px-4">
                {navItems.map((item) => (
                    <li key={item.href}>
                        <a 
                            href={item.href}
                            onClick={(e) => handleScroll(e, item.href)}
                            className="text-white text-sm md:text-base font-semibold px-3 py-2 rounded-md transition-colors duration-300 hover:bg-white/20"
                        >
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navigation;
