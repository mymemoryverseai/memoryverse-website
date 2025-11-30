import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link href="/">
                    <Logo />
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link href="#how-it-works" className="text-sm font-medium text-gray-300 hover:text-accent transition-colors">
                        Como Funciona
                    </Link>
                    <Link href="#examples" className="text-sm font-medium text-gray-300 hover:text-accent transition-colors">
                        Exemplos
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium text-gray-300 hover:text-accent transition-colors">
                        Planos
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="https://tally.so/r/jae0Mx" target="_blank">
                        <Button variant="primary" className="text-sm px-6 py-2">
                            Criar Memória
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    );
};
