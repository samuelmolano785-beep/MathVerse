import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DominoTile {
  id: number;
  left: number;
  right: number;
  equation?: string;
}

function generateDominoTiles(): DominoTile[] {
  const tiles: DominoTile[] = [];
  let id = 0;
  
  for (let i = 0; i < 6; i++) {
    const answer = Math.floor(Math.random() * 20) + 1;
    const ops = ['+', '-', '×'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    
    let num1, num2;
    if (op === '+') {
      num1 = Math.floor(Math.random() * answer);
      num2 = answer - num1;
    } else if (op === '-') {
      num1 = answer + Math.floor(Math.random() * 10);
      num2 = num1 - answer;
    } else {
      num2 = Math.floor(Math.random() * 5) + 1;
      num1 = answer / num2;
    }
    
    tiles.push({
      id: id++,
      left: answer,
      right: Math.floor(Math.random() * 20) + 1,
      equation: `${num1}${op}${num2}`,
    });
  }
  
  return tiles;
}

export default function DominoGame({ onBack, gameMode = "solo" }: { onBack: () => void; gameMode?: "solo" | "multiplayer" }) {
  const [playerTiles] = useState<DominoTile[]>(generateDominoTiles().slice(0, 5));
  const [aiTiles] = useState<DominoTile[]>(generateDominoTiles().slice(5, 10));
  const [board, setBoard] = useState<DominoTile[]>([generateDominoTiles()[0]]);
  const [score, setScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [selectedTile, setSelectedTile] = useState<number | null>(null);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);

  const canPlaceTile = (tile: DominoTile) => {
    const leftEnd = board[0].left;
    const rightEnd = board[board.length - 1].right;
    return tile.left === rightEnd || tile.right === leftEnd;
  };

  const placeTile = (tile: DominoTile, isAI = false) => {
    if (!canPlaceTile(tile)) return;
    
    const leftEnd = board[0].left;
    const rightEnd = board[board.length - 1].right;
    
    if (tile.left === rightEnd) {
      setBoard([...board, tile]);
    } else if (tile.right === leftEnd) {
      setBoard([tile, ...board]);
    }
    
    if (isAI) {
      setAiScore(prev => prev + 15);
    } else {
      setScore(prev => prev + 15);
    }
    setSelectedTile(null);
    
    if (gameMode === "solo" && !isAI) {
      setIsPlayerTurn(false);
      setTimeout(() => {
        const validAiTile = aiTiles.find(t => canPlaceTile(t));
        if (validAiTile) {
          placeTile(validAiTile, true);
        }
        setIsPlayerTurn(true);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={onBack} data-testid="button-back">
            ← Volver
          </Button>
          <div className="flex items-center gap-4">
            <Badge variant={gameMode === "solo" ? "secondary" : "default"} className="text-sm px-3 py-1">
              {gameMode === "solo" ? "🤖 vs IA" : "👥 Multijugador"}
            </Badge>
            {gameMode === "solo" && (
              <Badge variant="outline" className="text-sm px-3 py-1">
                <span className="font-mono">IA: {aiScore}</span>
              </Badge>
            )}
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <span className="font-mono">Tú: {score}</span>
            </Badge>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-display font-bold mb-2">Dominó Matemático</h2>
          <p className="text-muted-foreground">Conecta las fichas resolviendo ecuaciones</p>
        </div>

        <Card className="p-6">
          <div className="mb-4 text-sm text-muted-foreground text-center">
            Tablero de Juego
          </div>
          <div className="flex gap-2 overflow-x-auto pb-4 justify-center min-h-32 items-center">
            {board.map((tile, idx) => (
              <div
                key={tile.id}
                className="flex-shrink-0 bg-gradient-to-br from-chart-3/20 to-chart-3/5 border-2 border-chart-3 rounded-lg p-3 min-w-[120px]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-3xl font-bold font-mono text-center flex-1">
                    {tile.equation ? (
                      <div className="text-base">{tile.equation}</div>
                    ) : (
                      tile.left
                    )}
                  </div>
                  <div className="w-0.5 h-12 bg-chart-3" />
                  <div className="text-3xl font-bold font-mono text-center flex-1">
                    {tile.right}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-4 text-sm text-muted-foreground text-center">
            Tus Fichas {gameMode === "solo" && !isPlayerTurn && "(Esperando turno de IA...)"}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {playerTiles.map((tile) => {
              const canPlace = canPlaceTile(tile);
              return (
                <button
                  key={tile.id}
                  onClick={() => canPlace && isPlayerTurn && placeTile(tile)}
                  disabled={!isPlayerTurn || !canPlace}
                  className={`
                    bg-card border-2 rounded-lg p-4 transition-all
                    ${canPlace && isPlayerTurn
                      ? 'border-primary hover-elevate active-elevate-2 cursor-pointer' 
                      : 'border-muted opacity-50 cursor-not-allowed'
                    }
                    ${selectedTile === tile.id ? 'ring-2 ring-primary' : ''}
                  `}
                  data-testid={`tile-${tile.id}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-2xl font-bold font-mono text-center flex-1">
                      {tile.equation ? (
                        <div className="text-sm">{tile.equation}</div>
                      ) : (
                        tile.left
                      )}
                    </div>
                    <div className="w-0.5 h-8 bg-border" />
                    <div className="text-2xl font-bold font-mono text-center flex-1">
                      {tile.right}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
