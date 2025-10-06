import GameModeSelector from '../GameModeSelector';

export default function GameModeSelectorExample() {
  return (
    <GameModeSelector 
      onSelectMode={(mode) => console.log(`Modo seleccionado: ${mode}`)}
      onBack={() => console.log('Volver')}
    />
  );
}
