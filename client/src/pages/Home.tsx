import { useState } from "react";
import HomePage from "@/components/HomePage";
import SnakeGame from "@/components/SnakeGame";
import BingoGame from "@/components/BingoGame";
import DominoGame from "@/components/DominoGame";
import MathChatbot from "@/components/MathChatbot";

export default function Home() {
  const [currentGame, setCurrentGame] = useState<string | null>(null);

  const renderGame = () => {
    switch (currentGame) {
      case "snake":
        return <SnakeGame onBack={() => setCurrentGame(null)} />;
      case "bingo":
        return <BingoGame onBack={() => setCurrentGame(null)} />;
      case "domino":
        return <DominoGame onBack={() => setCurrentGame(null)} />;
      case "chatbot":
        return <MathChatbot onBack={() => setCurrentGame(null)} />;
      default:
        return <HomePage onSelectGame={setCurrentGame} />;
    }
  };

  return <div>{renderGame()}</div>;
}
