import MathChatbot from '../MathChatbot';

export default function MathChatbotExample() {
  return <MathChatbot onBack={() => console.log('Volver al menú')} />;
}
