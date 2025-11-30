import React from 'react';
import { Section } from '../layout/Section';
import { Upload, Wand2, Film } from 'lucide-react';

const steps = [
    {
        icon: Upload,
        title: "1. Envie suas Mídias",
        description: "Compartilhe suas fotos e vídeos favoritos através da nossa plataforma segura."
    },
    {
        icon: Wand2,
        title: "2. Mágica da IA",
        description: "Nossa IA analisa o conteúdo, seleciona os melhores momentos e cria uma narrativa emocionante."
    },
    {
        icon: Film,
        title: "3. Receba seu Filme",
        description: "Em poucos dias, você recebe um vídeo cinematográfico pronto para emocionar e compartilhar."
    }
];

export const HowItWorks: React.FC = () => {
    return (
        <Section id="how-it-works" className="bg-white/5">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Como Funciona</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Transformar suas memórias em arte nunca foi tão simples.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                    <div key={index} className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-accent/50 transition-all duration-300 group">
                        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                            <step.icon className="w-8 h-8 text-accent" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                        <p className="text-gray-400 leading-relaxed">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>
        </Section>
    );
};
