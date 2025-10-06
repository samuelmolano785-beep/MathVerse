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

function generateDominoSet(): { playerTiles: DominoTile[], aiTiles: DominoTile[], boardTile: DominoTile } {
  const values = [3, 5, 7, 8, 10, 12, 15, 18, 20];
  const allTiles: DominoTile[] = [];
  let id = 0;
  
  const createTile = (leftValue: number, rightValue: number): DominoTile => {
    const ops = ['+', '-', '×', '÷'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    
    let num1: number, num2: number, equation: string;
    if (op === '+') {
      num1 = Math.floor(Math.random() * leftValue);
      num2 = leftValue - num1;
      equation = `${num1}+${num2}`;
    } else if (op === '-') {
      num2 = Math.floor(Math.random() * Math.min(10, leftValue));
      num1 = leftValue + num2;
      equation = `${num1}-${num2}`;
    } else if (op === '×') {
      const factors = [];
      for (let i = 2; i <= 10; i++) {
        if (leftValue % i === 0) factors.push(i);
      }
      num2 = factors.length > 0 ? factors[Math.floor(Math.random() * factors.length)] : 1;
      num1 = leftValue / num2;
      equation = `${num1}×${num2}`;
    } else {
      num2 = Math.floor(Math.random() * 5) + 2;
      num1 = leftValue * num2;
      equation = `${num1}÷${num2}`;
    }
    
    return {
      id: id++,
      left: leftValue,
      right: rightValue,
      equation,
    };
  };
  
  const usedPairs = new Set<string>();
  
  while (allTiles.length < 20) {
    const left = values[Math.floor(Math.random() * values.length)];
    const right = values[Math.floor(Math.random() * values.length)];
    const pairKey = `${left}-${right}`;
    
    if (!usedPairs.has(pairKey)) {
      usedPairs.add(pairKey);
      allTiles.push(createTile(left, right));
    }
  }
  
  const shuffled = allTiles.sort(() => Math.random() - 0.5);
  
  return {
    boardTile: shuffled[0],
    playerTiles: shuffled.slice(1, 8),
    aiTiles: shuffled.slice(8, 15),
  };
}

export default function DominoGame({ onBack, gameMode = "solo" }: { onBack: () => void; gameMode?: "solo" | "multiplayer" }) {
  const [gameSet] = useState(() => generateDominoSet());
  const [playerTiles, setPlayerTiles] = useState<DominoTile[]>(gameSet.playerTiles);
  const [aiTiles, setAiTiles] = useState<DominoTile[]>(gameSet.aiTiles);
  const [board, setBoard] = useState<DominoTile[]>([gameSet.boardTile]);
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
    
    setBoard(currentBoard => {
      const leftEnd = currentBoard[0].left;
      const rightEnd = currentBoard[currentBoard.length - 1].right;
      
      if (tile.left === rightEnd) {
        return [...currentBoard, tile];
      } else if (tile.right === leftEnd) {
        return [tile, ...currentBoard];
      }
      return currentBoard;
    });
    
    if (isAI) {
      setAiScore(prev => prev + 15);
      setAiTiles(prev => prev.filter(t => t.id !== tile.id));
    } else {
      setScore(prev => prev + 15);
      setPlayerTiles(prev => prev.filter(t => t.id !== tile.id));
    }
    setSelectedTile(null);
    
    if (gameMode === "solo" && !isAI) {
      setIsPlayerTurn(false);
      setTimeout(() => {
        setAiTiles(currentAiTiles => {
          const validAiTile = currentAiTiles.find(t => canPlaceTile(t));
          if (validAiTile) {
            placeTile(validAiTile, true);
          }
          return currentAiTiles;
        });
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
