import React from 'react';
import { Button } from '../ui/Button';
import Link from 'next/link';

export const Hero: React.FC = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-20 blur-3xl"></div>
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                    Transformamos suas memórias <br />
                    em <span className="text-accent">filmes emocionantes</span> com IA
                </h1>

                <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
                    Dê vida às suas fotos e vídeos antigos. Criamos narrativas cinematográficas personalizadas que eternizam seus momentos mais preciosos.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="https://tally.so/r/jae0Mx" target="_blank">
                        <Button variant="primary" className="text-lg px-10 py-4 shadow-[0_0_30px_rgba(232,194,122,0.3)]">
                            Criar Minha Memória
                        </Button>
                    </Link>
                    <Link href="#how-it-works">
                        <Button variant="outline" className="text-lg px-10 py-4">
                            Ver Como Funciona
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};
