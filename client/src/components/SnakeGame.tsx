import { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type Position = { x: number; y: number };

interface MathProblem {
  question: string;
  answer: number;
  options: number[];
}

const GRID_SIZE = 15;
const CELL_SIZE = 24;

function generateProblem(difficulty: string): MathProblem {
  let num1, num2, operation, answer;
  
  if (difficulty === "Fácil") {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    operation = Math.random() > 0.5 ? "+" : "-";
    answer = operation === "+" ? num1 + num2 : Math.max(num1, num2) - Math.min(num1, num2);
  } else if (difficulty === "Medio") {
    num1 = Math.floor(Math.random() * 20) + 5;
    num2 = Math.floor(Math.random() * 10) + 1;
    operation = Math.random() > 0.5 ? "×" : "÷";
    if (operation === "×") {
      answer = num1 * num2;
    } else {
      answer = num1;
      num1 = answer * num2;
    }
  } else {
    num1 = Math.floor(Math.random() * 50) + 10;
    num2 = Math.floor(Math.random() * 20) + 5;
    const ops = ["+", "-", "×"];
    operation = ops[Math.floor(Math.random() * ops.length)];
    answer = operation === "+" ? num1 + num2 : operation === "-" ? num1 - num2 : num1 * num2;
  }

  const question = `${num1} ${operation} ${num2}`;
  const wrongAnswers = Array.from({ length: 3 }, () => {
    const offset = Math.floor(Math.random() * 10) - 5;
    return Math.max(0, answer + offset);
  }).filter(n => n !== answer);
  
  const options = [answer, ...wrongAnswers.slice(0, 3)]
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  return { question, answer, options };
}

export default function SnakeGame({ onBack, gameMode = "solo" }: { onBack: () => void; gameMode?: "solo" | "multiplayer" }) {
  const [snake, setSnake] = useState<Position[]>([{ x: 7, y: 7 }]);
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [food, setFood] = useState<Position>({ x: 10, y: 10 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [problem, setProblem] = useState<MathProblem>(generateProblem("Fácil"));
  const [difficulty, setDifficulty] = useState("Fácil");
  const [showAnswer, setShowAnswer] = useState(false);
  const [paused, setPaused] = useState(true);

  const moveSnake = useCallback(() => {
    if (gameOver || paused) return;

    setSnake(prev => {
      const head = prev[0];
      let newHead: Position;

      switch (direction) {
        case "UP": newHead = { x: head.x, y: head.y - 1 }; break;
        case "DOWN": newHead = { x: head.x, y: head.y + 1 }; break;
        case "LEFT": newHead = { x: head.x - 1, y: head.y }; break;
        case "RIGHT": newHead = { x: head.x + 1, y: head.y }; break;
      }

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameOver(true);
        return prev;
      }

      const newSnake = [newHead, ...prev];
      
      if (newHead.x === food.x && newHead.y === food.y) {
        setShowAnswer(true);
        setPaused(true);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, paused]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 200);
    return () => clearInterval(interval);
  }, [moveSnake]);

  const handleAnswer = (selectedAnswer: number) => {
    if (selectedAnswer === problem.answer) {
      setScore(prev => prev + 10);
      const newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      setFood(newFood);
      setProblem(generateProblem(difficulty));
      setShowAnswer(false);
      setPaused(false);
    } else {
      setGameOver(true);
    }
  };

  const resetGame = () => {
    setSnake([{ x: 7, y: 7 }]);
    setDirection("RIGHT");
    setFood({ x: 10, y: 10 });
    setScore(0);
    setGameOver(false);
    setProblem(generateProblem(difficulty));
    setShowAnswer(false);
    setPaused(true);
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
            <select 
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3 py-1 rounded-md bg-secondary text-secondary-foreground"
              data-testid="select-difficulty"
            >
              <option>Fácil</option>
              <option>Medio</option>
              <option>Difícil</option>
            </select>
          </div>
        </div>

        <Card className="p-6">
          <div className="space-y-4">
            {paused && !gameOver && !showAnswer && (
              <div className="text-center py-8">
                <h3 className="text-2xl font-display font-bold mb-4">¡Serpiente Matemática!</h3>
                <p className="text-muted-foreground mb-4">Come la comida y resuelve problemas matemáticos</p>
                <Button onClick={() => setPaused(false)} size="lg" data-testid="button-start">
                  Comenzar
                </Button>
              </div>
            )}

            {showAnswer && (
              <div className="text-center space-y-4 animate-scale-in">
                <h3 className="text-3xl font-display font-bold text-primary">
                  {problem.question} = ?
                </h3>
                <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                  {problem.options.map((option, idx) => (
                    <Button
                      key={idx}
                      size="lg"
                      variant="outline"
                      onClick={() => handleAnswer(option)}
                      className="text-2xl font-mono h-16 hover-elevate active-elevate-2"
                      data-testid={`button-answer-${option}`}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {gameOver && (
              <div className="text-center space-y-4">
                <h3 className="text-3xl font-display font-bold text-destructive">¡Juego Terminado!</h3>
                <p className="text-xl font-mono">Puntuación Final: {score}</p>
                <Button onClick={resetGame} size="lg" data-testid="button-restart">
                  Jugar de Nuevo
                </Button>
              </div>
            )}

            {!showAnswer && (
              <div 
                className="mx-auto border-2 border-border rounded-lg bg-card relative"
                style={{ 
                  width: GRID_SIZE * CELL_SIZE, 
                  height: GRID_SIZE * CELL_SIZE,
                  backgroundImage: `
                    linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                    linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
                  `,
                  backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`
                }}
              >
                {snake.map((segment, idx) => (
                  <div
                    key={idx}
                    className={`absolute rounded-sm ${idx === 0 ? 'bg-chart-5' : 'bg-chart-5/70'}`}
                    style={{
                      left: segment.x * CELL_SIZE,
                      top: segment.y * CELL_SIZE,
                      width: CELL_SIZE - 2,
                      height: CELL_SIZE - 2,
                    }}
                  />
                ))}
                <div
                  className="absolute bg-chart-3 rounded-full animate-pulse"
                  style={{
                    left: food.x * CELL_SIZE + 2,
                    top: food.y * CELL_SIZE + 2,
                    width: CELL_SIZE - 4,
                    height: CELL_SIZE - 4,
                  }}
                />
              </div>
            )}

            {!showAnswer && !gameOver && (
              <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                <div />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setDirection("UP")}
                  className="h-12 w-12"
                  data-testid="button-up"
                >
                  <ArrowUp className="h-6 w-6" />
                </Button>
                <div />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setDirection("LEFT")}
                  className="h-12 w-12"
                  data-testid="button-left"
                >
                  <ArrowLeft className="h-6 w-6" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setDirection("DOWN")}
                  className="h-12 w-12"
                  data-testid="button-down"
                >
                  <ArrowDown className="h-6 w-6" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setDirection("RIGHT")}
                  className="h-12 w-12"
                  data-testid="button-right"
                >
                  <ArrowRight className="h-6 w-6" />
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
