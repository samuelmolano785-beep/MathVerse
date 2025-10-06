import { useState } from "react";
import HomePage from "@/components/HomePage";
import GameModeSelector from "@/components/GameModeSelector";
import MultiplayerLobby from "@/components/MultiplayerLobby";
import SnakeGame from "@/components/SnakeGame";
import BingoGame from "@/components/BingoGame";
import DominoGame from "@/components/DominoGame";
import MathChatbot from "@/components/MathChatbot";

type GameMode = "solo" | "multiplayer" | null;

export default function Home() {
  const [currentGame, setCurrentGame] = useState<string | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>(null);
  const [showLobby, setShowLobby] = useState(false);

  const handleSelectGame = (game: string) => {
    if (game === "chatbot") {
      setCurrentGame(game);
      setGameMode("solo");
    } else {
      setCurrentGame(game);
    }
  };

  const handleSelectMode = (mode: GameMode) => {
    setGameMode(mode);
    if (mode === "multiplayer") {
      setShowLobby(true);
    }
  };

  const handleBackToHome = () => {
    setCurrentGame(null);
    setGameMode(null);
    setShowLobby(false);
  };

  const handleBackToModeSelector = () => {
    setGameMode(null);
    setShowLobby(false);
  };

  const getGameTitle = () => {
    switch (currentGame) {
      case "snake": return "Serpiente Matemática";
      case "bingo": return "Bingo Matemático";
      case "domino": return "Dominó Matemático";
      case "chatbot": return "Chatbot Matemático";
      default: return "";
    }
  };

  const renderContent = () => {
    if (!currentGame) {
      return <HomePage onSelectGame={handleSelectGame} />;
    }

    if (currentGame === "chatbot") {
      return <MathChatbot onBack={handleBackToHome} />;
    }

    if (!gameMode) {
      return (
        <GameModeSelector
          onSelectMode={handleSelectMode}
          onBack={handleBackToHome}
        />
      );
    }

    if (gameMode === "multiplayer" && showLobby) {
      return (
        <MultiplayerLobby
          gameTitle={getGameTitle()}
          onStartGame={() => setShowLobby(false)}
          onBack={handleBackToModeSelector}
        />
      );
    }

    switch (currentGame) {
      case "snake":
        return <SnakeGame onBack={handleBackToHome} gameMode={gameMode} />;
      case "bingo":
        return <BingoGame onBack={handleBackToHome} gameMode={gameMode} />;
      case "domino":
        return <DominoGame onBack={handleBackToHome} gameMode={gameMode} />;
      default:
        return <HomePage onSelectGame={handleSelectGame} />;
    }
  };

  return <div>{renderContent()}</div>;
}
