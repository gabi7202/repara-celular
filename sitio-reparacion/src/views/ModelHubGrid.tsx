import { ModelCard } from '../components/ModelCard';
import { MODELS } from '../lib/catalog';

/**
 * Cuadrícula completa de modelos para el directorio `/reparacion-iphone/`.
 * No lleva estado ni hidratación: HTML puro con un enlace por modelo para que
 * Google descubra las 31 fichas desde una página cercana a la home.
 */
export function ModelHubGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {MODELS.map((model) => (
        <ModelCard key={model.slug} model={model} />
      ))}
    </div>
  );
}
