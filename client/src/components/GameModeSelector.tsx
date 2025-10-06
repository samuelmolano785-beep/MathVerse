import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Bot, Trophy } from "lucide-react";

interface GameModeSelectorProps {
  onSelectMode: (mode: "solo" | "multiplayer") => void;
  onBack: () => void;
}

export default function GameModeSelector({ onSelectMode, onBack }: GameModeSelectorProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-6">
        <div className="text-center mb-8">
          <Button variant="outline" onClick={onBack} className="mb-6" data-testid="button-back">
            ← Volver al Inicio
          </Button>
          <h2 className="text-4xl font-display font-bold mb-4">Elige tu Modo de Juego</h2>
          <p className="text-muted-foreground text-lg">¿Cómo quieres jugar?</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card 
            className="p-8 hover-elevate active-elevate-2 cursor-pointer transition-all"
            onClick={() => onSelectMode("solo")}
            data-testid="card-solo-mode"
          >
            <div className="text-center space-y-4">
              <div className="mx-auto w-20 h-20 bg-chart-1/20 rounded-full flex items-center justify-center">
                <Bot className="h-10 w-10 text-chart-1" />
              </div>
              <h3 className="text-2xl font-display font-bold">Jugar Solo</h3>
              <p className="text-muted-foreground">
                Practica y mejora tus habilidades jugando contra la inteligencia artificial
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Trophy className="h-4 w-4" />
                <span>Desafía a la IA</span>
              </div>
            </div>
          </Card>

          <Card 
            className="p-8 hover-elevate active-elevate-2 cursor-pointer transition-all"
            onClick={() => onSelectMode("multiplayer")}
            data-testid="card-multiplayer-mode"
          >
            <div className="text-center space-y-4">
              <div className="mx-auto w-20 h-20 bg-chart-3/20 rounded-full flex items-center justify-center">
                <Users className="h-10 w-10 text-chart-3" />
              </div>
              <h3 className="text-2xl font-display font-bold">Multijugador</h3>
              <p className="text-muted-foreground">
                Compite en tiempo real con amigos y otros jugadores de todo el mundo
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>Hasta 6 jugadores</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
