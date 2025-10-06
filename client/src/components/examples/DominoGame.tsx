import DominoGame from '../DominoGame';

export default function DominoGameExample() {
  return <DominoGame onBack={() => console.log('Volver al menú')} />;
}
