import React from "react";
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
    children: React.ReactNode;
    id?: string;
    className?: string;
    // Decorações opcionais para o lado esquerdo e direito da seção
    leftDecoration?: React.ReactNode;
    rightDecoration?: React.ReactNode;
    containerClassname?: string;
} 

export const SectionWrapper = ({children, id, className, leftDecoration, rightDecoration, containerClassname}: SectionWrapperProps) => { return (
      <section id={id} className={cn("relative w-full overflow-hidden py-20 lg:py-32", className)}>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
            {leftDecoration}
        </div>
        <div className={cn("container mx-auto px-4 relative z-10 max-w-5xl", containerClassname)}>
            {children}
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
            {rightDecoration}
        </div>
      </section>
    )
}

// Esse componente garante o Safe Area central para o conteúdo enquanto expõe slots laterais para elementos decorativos que podem ser posicionados à esquerda e à direita da seção, sem interferir no conteúdo principal. Ele é ideal para criar seções visualmente interessantes em uma landing page, permitindo a adição de elementos gráficos ou decorativos que complementam o conteúdo central.