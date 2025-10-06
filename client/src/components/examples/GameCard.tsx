import GameCard from '../GameCard';
import { Worm } from 'lucide-react';

export default function GameCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <GameCard
        title="Serpiente Matemática"
        description="Resuelve operaciones para hacer crecer a tu serpiente"
        icon={Worm}
        color="bg-chart-5/5"
        difficulty="Fácil"
        players="1-2 jugadores"
        onPlay={() => console.log('Iniciando Serpiente Matemática')}
      />
    </div>
  );
}
