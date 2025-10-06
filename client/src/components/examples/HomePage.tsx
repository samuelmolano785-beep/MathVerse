import HomePage from '../HomePage';

export default function HomePageExample() {
  return <HomePage onSelectGame={(game) => console.log(`Juego seleccionado: ${game}`)} />;
}
