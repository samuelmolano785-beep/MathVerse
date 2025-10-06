import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users, Crown, Copy, Check } from "lucide-react";

interface Player {
  id: string;
  name: string;
  isReady: boolean;
  isHost: boolean;
}

interface MultiplayerLobbyProps {
  onStartGame: () => void;
  onBack: () => void;
  gameTitle: string;
}

//todo: remove mock functionality - replace with real WebSocket multiplayer
export default function MultiplayerLobby({ onStartGame, onBack, gameTitle }: MultiplayerLobbyProps) {
  const [players, setPlayers] = useState<Player[]>([
    { id: "1", name: "Tú", isReady: false, isHost: true },
  ]);
  const [roomCode] = useState("MATH" + Math.floor(Math.random() * 10000));
  const [copied, setCopied] = useState(false);
  const [playerName, setPlayerName] = useState("Jugador");

  const toggleReady = () => {
    setPlayers(players.map(p => 
      p.id === "1" ? { ...p, isReady: !p.isReady } : p
    ));
  };

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const canStart = players.every(p => p.isReady) && players.length >= 1;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={onBack} data-testid="button-back">
            ← Volver
          </Button>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {gameTitle}
          </Badge>
        </div>

        <Card className="p-6">
          <div className="text-center space-y-4 mb-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full">
              <Users className="h-5 w-5 text-primary" />
              <span className="font-display font-bold text-primary">Sala Multijugador</span>
            </div>
            
            <div className="flex items-center justify-center gap-3">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Código de Sala</p>
                <div className="flex items-center gap-2">
                  <code className="text-3xl font-mono font-bold bg-secondary px-4 py-2 rounded-lg">
                    {roomCode}
                  </code>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={copyRoomCode}
                    data-testid="button-copy-code"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              Comparte este código con tus amigos para que se unan
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg">
                Jugadores ({players.length}/6)
              </h3>
              <Badge variant={canStart ? "default" : "secondary"}>
                {canStart ? "Listo para empezar" : "Esperando jugadores"}
              </Badge>
            </div>

            <div className="space-y-2">
              {players.map((player) => (
                <Card key={player.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-chart-1 text-white">
                          {player.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{player.name}</p>
                          {player.isHost && (
                            <Crown className="h-4 w-4 text-chart-3" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {player.isHost ? "Anfitrión" : "Jugador"}
                        </p>
                      </div>
                    </div>
                    <Badge variant={player.isReady ? "default" : "secondary"}>
                      {player.isReady ? "Listo" : "No listo"}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button
              onClick={toggleReady}
              variant={players[0].isReady ? "secondary" : "default"}
              className="flex-1"
              data-testid="button-toggle-ready"
            >
              {players[0].isReady ? "Cancelar" : "Estoy Listo"}
            </Button>
            
            {players[0].isHost && (
              <Button
                onClick={onStartGame}
                disabled={!canStart}
                className="flex-1"
                data-testid="button-start-game"
              >
                Iniciar Juego
              </Button>
            )}
          </div>

          <p className="text-xs text-muted-foreground text-center mt-4">
            💡 Consejo: Todos los jugadores deben marcar "Listo" para comenzar
          </p>
        </Card>

        <Card className="p-4 bg-chart-1/5 border-chart-1/20">
          <p className="text-sm text-center text-muted-foreground">
            🎮 El modo multijugador en tiempo real se activará próximamente con WebSocket
          </p>
        </Card>
      </div>
    </div>
  );
}
