import type { CSSProperties, ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Retraso en milisegundos para escalonar la aparición. */
  delay?: number;
}

/**
 * Contenedor que aparece con un desplazamiento suave al entrar en el viewport.
 *
 * No usa estado ni efectos de React: el HTML sale visible si no hay JavaScript
 * y un script global del layout (ver `BaseLayout.astro`) marca los elementos
 * con `data-reveal-state="visible"` cuando intersectan. Así funciona igual en
 * secciones estáticas (cero JS) y dentro de islas hidratadas.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <div
      data-reveal=""
      className={className}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
