import React, { useState, useEffect } from 'react';
import { VolleyballIcon, MenuIcon, CloseIcon } from './icons/Icons';
import { useAuth } from '../hooks/useAuth';

interface NavbarProps {
  onReserveClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReserveClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { isAuthenticated, isVerified, user, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        const targetId = event.currentTarget.getAttribute('href')?.substring(1);
        if (targetId) {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
        setIsMenuOpen(false);
    };

    const navLinks = (
        <>
            <a href="#about" className="py-2 hover:text-brand-turquoise transition-colors" onClick={handleNavClick}>Sobre Nosotros</a>
            <a href="#gallery" className="py-2 hover:text-brand-turquoise transition-colors" onClick={handleNavClick}>Galería</a>
            <a href="#location" className="py-2 hover:text-brand-turquoise transition-colors" onClick={handleNavClick}>Ubicación</a>
        </>
    );
    
    const UserActions = () => {
        if (isAuthenticated && isVerified && user) {
            return (
                <div className="flex items-center space-x-4">
                    <span className="hidden sm:block text-white">Hola, {user.name.split(' ')[0]}</span>
                    <button
                        onClick={() => logout()}
                        className="bg-red-500 text-white font-bold py-2 px-4 rounded-full hover:bg-red-600 transition-all text-sm"
                    >
                        Salir
                    </button>
                </div>
            )
        }
        return (
            <button 
                onClick={onReserveClick}
                className="hidden sm:block bg-brand-turquoise text-white font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-all transform hover:scale-105"
            >
                Reservar
            </button>
        )
    }
    
    const MobileUserActions = () => {
        if (isAuthenticated && isVerified && user) {
             return (
                <div className="flex flex-col items-center space-y-4 mt-8">
                    <span className="text-xl">Hola, {user.name.split(' ')[0]}</span>
                    <button
                        onClick={() => {
                            setIsMenuOpen(false);
                            logout();
                        }}
                        className="bg-red-500 text-white font-bold py-3 px-8 rounded-full"
                    >
                        Salir
                    </button>
                </div>
            )
        }
        return (
            <button 
                onClick={() => {
                    setIsMenuOpen(false);
                    onReserveClick();
                }}
                className="sm:hidden mt-8 bg-brand-turquoise text-white font-bold py-3 px-8 rounded-full"
            >
                Reservar
            </button>
        )
    }

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-30 p-4 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-brand-green shadow-lg' : 'bg-transparent'}`}>
                <div className="container mx-auto flex justify-between items-center text-white">
                    <a href="#" className="flex items-center space-x-2 z-40" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'})}}>
                        <VolleyballIcon className="w-8 h-8 text-brand-turquoise" />
                        <span className="text-2xl font-bold font-poppins">Selvarena</span>
                    </a>
                    
                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks}
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <UserActions />

                        {/* Mobile Menu Button */}
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden z-40">
                            {isMenuOpen ? <CloseIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-brand-green z-20 pt-24 text-white transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
                <div className="container mx-auto flex flex-col items-center justify-start h-full space-y-8 text-2xl font-poppins">
                    {navLinks}
                    <MobileUserActions />
                </div>
            </div>
        </>
    );
};