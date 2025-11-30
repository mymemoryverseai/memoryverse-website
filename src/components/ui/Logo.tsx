import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = '' }) => {
    return (
        <div className={`font-bold text-2xl tracking-tighter flex items-center gap-1 ${className}`}>
            <span className="text-primary bg-accent px-2 py-1 rounded-lg">MV</span>
            <span className="text-white hidden sm:block">MemoryVerse</span>
        </div>
    );
};
