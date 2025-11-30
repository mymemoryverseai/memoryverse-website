import React from 'react';
import { Section } from '../layout/Section';
import { Play } from 'lucide-react';

const examples = [
    { title: "Casamento Vintage", category: "Restauração" },
    { title: "Viagem em Família", category: "Narrativa" },
    { title: "Primeiros Passos", category: "Infantil" },
];

export const Examples: React.FC = () => {
    return (
        <Section id="examples">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Exemplos de Vídeos</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Veja como transformamos momentos simples em cinema.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {examples.map((example, index) => (
                    <div key={index} className="group relative aspect-video bg-gray-900 rounded-2xl overflow-hidden border border-white/10 hover:border-accent transition-all duration-300 cursor-pointer">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
                                <Play className="w-6 h-6 text-white fill-white" />
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            <span className="text-accent text-xs font-bold tracking-wider uppercase mb-2 block">
                                {example.category}
                            </span>
                            <h3 className="text-xl font-bold text-white">{example.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};
