import BingoGame from '../BingoGame';

export default function BingoGameExample() {
  return <BingoGame onBack={() => console.log('Volver al menú')} />;
}
