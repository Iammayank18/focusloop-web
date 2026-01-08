
import { redirectToWebStore } from '@/utils/redirectUrl';
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

interface HeaderProps {
    scrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ scrolled }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const isHome = location.pathname === '/';

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        if (!isHome) {
            e.preventDefault();
            navigate('/', { state: { scrollTo: id } });
            // The scroll logic will be handled by a separate effect or in the HomePage if needed, 
            // but for simple cases, navigate to root and then scroll.
            // However, since we are using hash links, they might work automatically if we are on home.
        }
    };

    return (
        <header
            className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
                ? 'bg-bg-primary/90 backdrop-blur-md border-b border-border-color py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex items-center justify-between">
                <Link
                    to="/"
                    className="flex items-center gap-2 cursor-pointer group decoration-transparent"
                >
                    <span className="material-symbols-outlined text-primary text-3xl transition-transform group-hover:rotate-12">timelapse</span>
                    <h2 className="text-xl font-black leading-tight tracking-[-0.015em] text-text-primary">FocusLoop</h2>
                </Link>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
                    <a
                        href="#features"
                        onClick={(e) => handleNavClick(e, 'features')}
                        className="hover:text-primary transition-colors"
                    >
                        Features
                    </a>
                    <a
                        href="#workflow"
                        onClick={(e) => handleNavClick(e, 'workflow')}
                        className="hover:text-primary transition-colors"
                    >
                        Workflow
                    </a>
                    <a
                        href="#benefits"
                        onClick={(e) => handleNavClick(e, 'benefits')}
                        className="hover:text-primary transition-colors"
                    >
                        Why FocusLoop
                    </a>
                </nav>

                <button onClick={redirectToWebStore} className="hidden sm:flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-primary hover:bg-primary-dark transition-all transform hover:scale-[1.02] text-white text-sm font-bold leading-normal shadow-md shadow-primary/10">
                    Add to Chrome
                </button>

                <button className="sm:hidden text-text-primary">
                    <span className="material-symbols-outlined">menu</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
