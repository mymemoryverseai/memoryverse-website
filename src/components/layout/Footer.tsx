import React from 'react';
import { Logo } from '../ui/Logo';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-black/50 border-t border-white/10 py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <Logo />
                        <p className="text-gray-400 text-sm text-center md:text-left max-w-xs">
                            Transformando suas memórias mais preciosas em obras-primas cinematográficas com o poder da IA.
                        </p>
                    </div>

                    <div className="flex gap-8 text-sm text-gray-400">
                        <a href="#" className="hover:text-accent transition-colors">Termos</a>
                        <a href="#" className="hover:text-accent transition-colors">Privacidade</a>
                        <a href="#" className="hover:text-accent transition-colors">Contato</a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
                    © {new Date().getFullYear()} MemoryVerse. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};
