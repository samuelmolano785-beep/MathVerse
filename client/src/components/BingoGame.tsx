import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

interface BingoCell {
  number: number;
  marked: boolean;
}

function generateBingoCard(): BingoCell[][] {
  const card: BingoCell[][] = [];
  const usedNumbers = new Set<number>();
  
  for (let row = 0; row < 5; row++) {
    card[row] = [];
    for (let col = 0; col < 5; col++) {
      if (row === 2 && col === 2) {
        card[row][col] = { number: 0, marked: true };
      } else {
        let num;
        do {
          num = Math.floor(Math.random() * 75) + 1;
        } while (usedNumbers.has(num));
        usedNumbers.add(num);
        card[row][col] = { number: num, marked: false };
      }
    }
  }
  return card;
}

function generateMathProblem(targetNumber: number): { question: string; answer: number } {
  const operations = [
    { question: `${targetNumber - 5} + 5`, answer: targetNumber },
    { question: `${targetNumber + 10} - 10`, answer: targetNumber },
    { question: `${Math.floor(targetNumber / 2)} × 2`, answer: targetNumber },
    { question: `${targetNumber * 3} ÷ 3`, answer: targetNumber },
  ];
  return operations[Math.floor(Math.random() * operations.length)];
}

export default function BingoGame({ onBack, gameMode = "solo" }: { onBack: () => void; gameMode?: "solo" | "multiplayer" }) {
  const [card, setCard] = useState<BingoCell[][]>(generateBingoCard());
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [currentProblem, setCurrentProblem] = useState<{ question: string; answer: number } | null>(null);
  const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  const checkBingo = (updatedCard: BingoCell[][]) => {
    for (let i = 0; i < 5; i++) {
      if (updatedCard[i].every(cell => cell.marked)) return true;
      if (updatedCard.every(row => row[i].marked)) return true;
    }
    
    if (updatedCard.every((row, i) => row[i].marked)) return true;
    if (updatedCard.every((row, i) => row[4 - i].marked)) return true;
    
    return false;
  };

  const callNumber = () => {
    const availableNumbers = Array.from({ length: 75 }, (_, i) => i + 1)
      .filter(n => !calledNumbers.includes(n));
    
    if (availableNumbers.length === 0) return;
    
    const newNumber = availableNumbers[Math.floor(Math.random() * availableNumbers.length)];
    const problem = generateMathProblem(newNumber);
    
    setCurrentNumber(newNumber);
    setCurrentProblem(problem);
  };

  const markNumber = (rowIdx: number, colIdx: number) => {
    if (card[rowIdx][colIdx].number !== currentNumber || card[rowIdx][colIdx].marked) return;
    
    const updatedCard = card.map((row, ri) => 
      row.map((cell, ci) => 
        ri === rowIdx && ci === colIdx ? { ...cell, marked: true } : cell
      )
    );
    
    setCard(updatedCard);
    setCalledNumbers([...calledNumbers, currentNumber!]);
    setScore(prev => prev + 10);
    setCurrentNumber(null);
    setCurrentProblem(null);
    
    if (checkBingo(updatedCard)) {
      setGameWon(true);
    }
  };

  const resetGame = () => {
    setCard(generateBingoCard());
    setCurrentNumber(null);
    setCurrentProblem(null);
    setCalledNumbers([]);
    setScore(0);
    setGameWon(false);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={onBack} data-testid="button-back">
            ← Volver
          </Button>
          <div className="flex items-center gap-4">
            <Badge variant={gameMode === "solo" ? "secondary" : "default"} className="text-sm px-3 py-1">
              {gameMode === "solo" ? "🤖 vs IA" : "👥 Multijugador"}
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <span className="font-mono">Puntos: {score}</span>
            </Badge>
          </div>
        </div>

        {gameWon && (
          <Card className="p-8 text-center animate-scale-in bg-gradient-to-br from-chart-2/20 to-chart-3/20">
            <Sparkles className="h-16 w-16 mx-auto text-chart-2 mb-4 animate-bounce-subtle" />
            <h2 className="text-4xl font-display font-bold text-chart-2 mb-2">¡BINGO!</h2>
            <p className="text-xl mb-4">Puntuación: {score}</p>
            <Button onClick={resetGame} size="lg" data-testid="button-restart">
              Jugar de Nuevo
            </Button>
          </Card>
        )}

        {!gameWon && (
          <>
            <Card className="p-6">
              <h2 className="text-3xl font-display font-bold text-center mb-6">Bingo Matemático</h2>
              
              {currentProblem ? (
                <div className="text-center space-y-4 mb-6 animate-scale-in">
                  <p className="text-xl text-muted-foreground">Resuelve el problema:</p>
                  <h3 className="text-4xl font-display font-bold text-primary">
                    {currentProblem.question} = ?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Haz clic en la respuesta correcta en tu tablero
                  </p>
                </div>
              ) : (
                <div className="text-center mb-6">
                  <Button 
                    onClick={callNumber} 
                    size="lg" 
                    className="rounded-full"
                    data-testid="button-call-number"
                  >
                    Llamar Número
                  </Button>
                </div>
              )}

              <div className="grid grid-cols-5 gap-2 max-w-lg mx-auto">
                {card.map((row, rowIdx) => 
                  row.map((cell, colIdx) => (
                    <button
                      key={`${rowIdx}-${colIdx}`}
                      onClick={() => currentNumber && markNumber(rowIdx, colIdx)}
                      className={`
                        aspect-square rounded-lg flex items-center justify-center text-xl font-bold
                        transition-all duration-300 border-2
                        ${cell.marked 
                          ? 'bg-chart-4 text-white border-chart-4 scale-95' 
                          : 'bg-card border-border hover-elevate active-elevate-2'
                        }
                        ${cell.number === currentNumber ? 'ring-2 ring-primary animate-pulse' : ''}
                      `}
                      data-testid={`cell-${rowIdx}-${colIdx}`}
                    >
                      {cell.number === 0 ? '★' : cell.number}
                    </button>
                  ))
                )}
              </div>
            </Card>

            <Card className="p-4">
              <p className="text-sm text-muted-foreground text-center">
                Números llamados: {calledNumbers.length === 0 ? 'Ninguno' : calledNumbers.join(', ')}
              </p>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
