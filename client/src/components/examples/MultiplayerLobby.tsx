import MultiplayerLobby from '../MultiplayerLobby';

export default function MultiplayerLobbyExample() {
  return (
    <MultiplayerLobby
      gameTitle="Serpiente Matemática"
      onStartGame={() => console.log('Iniciar juego')}
      onBack={() => console.log('Volver')}
    />
  );
}
