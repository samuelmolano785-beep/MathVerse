import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface GameCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  difficulty: string;
  players?: string;
  onPlay: () => void;
}

export default function GameCard({
  title,
  description,
  icon: Icon,
  color,
  difficulty,
  players,
  onPlay,
}: GameCardProps) {
  return (
    <Card className={`overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 ${color}`}>
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className={`p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-${color}/30`}>
            <Icon className="h-8 w-8 text-primary" />
          </div>
          <Badge variant="secondary" className="text-xs">
            {difficulty}
          </Badge>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-2xl font-display font-bold text-card-foreground">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>

        {players && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>👥 {players}</span>
          </div>
        )}

        <Button 
          onClick={onPlay} 
          className="w-full rounded-full font-semibold" 
          size="lg"
          data-testid={`button-play-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Jugar Ahora
        </Button>
      </div>
    </Card>
  );
}
