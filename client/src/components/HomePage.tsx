import { useState } from "react";
import GameCard from "./GameCard";
import { Worm, Grid3x3, Sparkles, MessageSquare } from "lucide-react";

interface HomePageProps {
  onSelectGame: (game: string) => void;
}

export default function HomePage({ onSelectGame }: HomePageProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden bg-gradient-to-br from-chart-1/20 via-chart-4/10 to-chart-3/20 border-b">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTI0IDQyYzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNnoiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 text-center">
          <div className="inline-block mb-6">
            <div className="flex items-center gap-3 bg-primary/10 px-6 py-3 rounded-full border border-primary/20">
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">Aprende Jugando</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 bg-gradient-to-r from-chart-1 via-chart-4 to-chart-3 bg-clip-text text-transparent">
            Parque Matemático
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Descubre la diversión de las matemáticas con juegos interactivos educativos
          </p>

          <div className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-2 rounded-full" />
              <span>Multijugador</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-3 rounded-full" />
              <span>Varios niveles</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-4 rounded-full" />
              <span>Chatbot IA</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Elige tu Aventura Matemática
          </h2>
          <p className="text-muted-foreground text-lg">
            Cuatro juegos increíbles para dominar las matemáticas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GameCard
            title="Serpiente Matemática"
            description="Resuelve operaciones para hacer crecer tu serpiente y alcanzar la puntuación más alta"
            icon={Worm}
            color="bg-chart-5/5"
            difficulty="Fácil - Difícil"
            players="1-2 jugadores"
            onPlay={() => onSelectGame("snake")}
          />
          
          <GameCard
            title="Dominó Matemático"
            description="Conecta fichas resolviendo ecuaciones en este clásico juego de estrategia"
            icon={Grid3x3}
            color="bg-chart-3/5"
            difficulty="Medio"
            players="1-4 jugadores"
            onPlay={() => onSelectGame("domino")}
          />
          
          <GameCard
            title="Bingo Matemático"
            description="Marca números resolviendo problemas matemáticos para ganar el bingo"
            icon={Grid3x3}
            color="bg-chart-4/5"
            difficulty="Fácil - Medio"
            players="1-6 jugadores"
            onPlay={() => onSelectGame("bingo")}
          />
          
          <GameCard
            title="Chatbot Matemático"
            description="Chatea con tu asistente IA para resolver dudas y generar ejercicios"
            icon={MessageSquare}
            color="bg-chart-1/5"
            difficulty="Todos los niveles"
            onPlay={() => onSelectGame("chatbot")}
          />
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-3">
            <div className="w-12 h-12 bg-chart-2/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="font-display font-bold text-lg">Aprende Jugando</h3>
            <p className="text-sm text-muted-foreground">
              Domina las matemáticas mientras te diviertes con juegos interactivos
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="w-12 h-12 bg-chart-3/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl">🏆</span>
            </div>
            <h3 className="font-display font-bold text-lg">Desafía Amigos</h3>
            <p className="text-sm text-muted-foreground">
              Compite en tiempo real con otros jugadores en modo multijugador
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="w-12 h-12 bg-chart-1/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="font-display font-bold text-lg">Asistente IA</h3>
            <p className="text-sm text-muted-foreground">
              Obtén ayuda personalizada con nuestro chatbot matemático inteligente
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
