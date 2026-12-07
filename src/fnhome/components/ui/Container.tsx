import React from 'react';

interface ContainerProps {
    children?: React.ReactNode;
    className?: string;
    variant?: 'default' | 'wide' | 'full';
}

export const Container: React.FC<ContainerProps> = ({
    children,
    className = "",
    variant = "default"
}) => {
    let baseClasses = "mx-auto relative z-10";
    let variantClasses = "";

    switch (variant) {
        case "wide":
            // wide = grids, pricing, Bento, calculadoras, depoimentos estáticos
            variantClasses = "max-w-[1280px] w-full px-4 md:px-6";
            break;
        case "full":
            // full = hero visual, marquee/carrossel infinito, áreas visuais sangradas
            const hasCustomPadding = /\bpx-\d+\b|\bpx-\[\w+\]\b/.test(className);
            variantClasses = `w-full max-w-none ${hasCustomPadding ? "" : "px-6 md:px-12 lg:px-16"}`;
            break;
        case "default":
        default:
            // default = conteúdo editorial, texto, FAQ, páginas simples
            variantClasses = "max-w-[1280px] w-full px-6 md:px-8";
            break;
    }

    return (
        <div className={`${baseClasses} ${variantClasses} ${className}`}>{children}</div>
    );
};

