import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, User, Sparkles } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

//todo: remove mock functionality - replace with real OpenAI integration
const getMockResponse = (question: string): string => {
  const lowerQ = question.toLowerCase();
  
  if (lowerQ.includes("suma") || lowerQ.includes("+")) {
    return "¡Claro! La suma es juntar cantidades. Por ejemplo: 5 + 3 = 8. Es como tener 5 manzanas y agregar 3 más, ¡ahora tienes 8 manzanas! 🍎";
  }
  if (lowerQ.includes("resta") || lowerQ.includes("-")) {
    return "La resta es quitar cantidades. Por ejemplo: 10 - 4 = 6. Si tienes 10 dulces y comes 4, te quedan 6. 🍬";
  }
  if (lowerQ.includes("multiplica") || lowerQ.includes("×") || lowerQ.includes("*")) {
    return "La multiplicación es sumar el mismo número varias veces. Por ejemplo: 3 × 4 = 12 es lo mismo que 3 + 3 + 3 + 3. ¡Es como tener 3 grupos de 4! 🎯";
  }
  if (lowerQ.includes("divide") || lowerQ.includes("÷") || lowerQ.includes("/")) {
    return "La división es repartir en partes iguales. Por ejemplo: 12 ÷ 3 = 4 significa que si tienes 12 galletas y las repartes entre 3 amigos, cada uno recibe 4. 🍪";
  }
  if (lowerQ.includes("fraccion")) {
    return "Las fracciones representan partes de un todo. 1/2 significa una mitad, como cortar una pizza en 2 partes iguales. 🍕";
  }
  if (lowerQ.includes("ejercicio") || lowerQ.includes("problema")) {
    return "Aquí tienes un ejercicio: Si María tiene 15 caramelos y le da 7 a su hermano, ¿cuántos le quedan? (Respuesta: 15 - 7 = 8 caramelos)";
  }
  
  return "¡Hola! Soy tu asistente matemático. Puedo ayudarte con sumas, restas, multiplicaciones, divisiones, fracciones y más. ¿Qué te gustaría aprender hoy? 🤓";
};

export default function MathChatbot({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      content: "¡Hola! 👋 Soy tu asistente matemático. Puedo ayudarte a resolver problemas, explicar conceptos y generar ejercicios de práctica. ¿En qué puedo ayudarte hoy?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length,
      role: "user",
      content: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    //todo: remove mock functionality - replace with real OpenAI API call
    setTimeout(() => {
      const assistantMessage: Message = {
        id: messages.length + 1,
        role: "assistant",
        content: getMockResponse(input),
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const quickActions = [
    "¿Cómo sumar fracciones?",
    "Dame un ejercicio de multiplicación",
    "Explica las divisiones",
    "¿Qué son los números primos?",
  ];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={onBack} data-testid="button-back">
            ← Volver
          </Button>
          <Badge variant="secondary" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Chatbot Matemático
          </Badge>
        </div>

        <Card className="h-[600px] flex flex-col">
          <div className="p-4 border-b">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-chart-1/20 rounded-full">
                <Bot className="h-6 w-6 text-chart-1" />
              </div>
              <div>
                <h3 className="font-display font-bold">Asistente Matemático</h3>
                <p className="text-xs text-muted-foreground">Siempre listo para ayudar</p>
              </div>
            </div>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"} animate-scale-in`}
                >
                  {message.role === "assistant" && (
                    <div className="p-2 bg-chart-1/20 rounded-full h-10 w-10 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-5 w-5 text-chart-1" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                  {message.role === "user" && (
                    <div className="p-2 bg-primary/20 rounded-full h-10 w-10 flex items-center justify-center flex-shrink-0">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="p-2 bg-chart-1/20 rounded-full h-10 w-10 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-chart-1 animate-pulse" />
                  </div>
                  <div className="bg-card border rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t space-y-3">
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="sm"
                  onClick={() => setInput(action)}
                  className="text-xs"
                  data-testid={`quick-action-${idx}`}
                >
                  {action}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Escribe tu pregunta matemática..."
                className="flex-1"
                data-testid="input-message"
              />
              <Button
                onClick={handleSend}
                size="icon"
                disabled={!input.trim() || isLoading}
                data-testid="button-send"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
