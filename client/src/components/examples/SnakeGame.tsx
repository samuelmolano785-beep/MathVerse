import SnakeGame from '../SnakeGame';

export default function SnakeGameExample() {
  return <SnakeGame onBack={() => console.log('Volver al menú')} />;
}
