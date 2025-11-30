import React from 'react';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { Check } from 'lucide-react';
import Link from 'next/link';

const plans = [
    {
        name: "Essencial",
        price: "R$ 97",
        description: "Perfeito para um evento único.",
        features: ["1 Vídeo de até 2 minutos", "Edição com IA", "Música licenciada", "Entrega em 48h"],
        highlight: false
    },
    {
        name: "Cinematic",
        price: "R$ 197",
        description: "A experiência completa do MemoryVerse.",
        features: ["1 Vídeo de até 5 minutos", "Narrativa avançada", "Correção de cor estilo cinema", "Música premium", "Entrega em 24h"],
        highlight: true
    },
    {
        name: "Legado",
        price: "R$ 497",
        description: "Para preservar a história da família.",
        features: ["Pacote com 3 vídeos", "Documentário familiar", "Entrevistas (opcional)", "Álbum digital incluso", "Suporte prioritário"],
        highlight: false
    }
];

export const Pricing: React.FC = () => {
    return (
        <Section id="pricing" className="bg-white/5">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Planos e Preços</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Escolha o plano ideal para eternizar suas memórias.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {plans.map((plan, index) => (
                    <div key={index} className={`relative p-8 rounded-3xl border ${plan.highlight ? 'bg-white/10 border-accent shadow-[0_0_30px_rgba(232,194,122,0.1)]' : 'bg-transparent border-white/10'} flex flex-col`}>
                        {plan.highlight && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                Mais Popular
                            </div>
                        )}

                        <div className="mb-8">
                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <div className="text-4xl font-bold mb-2">{plan.price}</div>
                            <p className="text-gray-400 text-sm">{plan.description}</p>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                    <Check className="w-5 h-5 text-accent shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <Link href="https://tally.so/r/jae0Mx" target="_blank" className="w-full">
                            <Button variant={plan.highlight ? 'primary' : 'outline'} className="w-full">
                                Escolher {plan.name}
                            </Button>
                        </Link>
                    </div>
                ))}
            </div>
        </Section>
    );
};
