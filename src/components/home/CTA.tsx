import React from 'react';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import Link from 'next/link';

export const CTA: React.FC = () => {
    return (
        <Section className="text-center">
            <div className="max-w-4xl mx-auto bg-gradient-to-b from-primary/20 to-transparent p-12 rounded-3xl border border-primary/30">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    Pronto para transformar suas memórias?
                </h2>
                <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                    Não deixe suas histórias se perderem no tempo. Comece hoje mesmo a criar seu legado cinematográfico.
                </p>
                <Link href="https://tally.so/r/jae0Mx" target="_blank">
                    <Button variant="primary" className="text-lg px-12 py-4 shadow-[0_0_30px_rgba(74,29,137,0.5)]">
                        Começar Agora
                    </Button>
                </Link>
            </div>
        </Section>
    );
};
