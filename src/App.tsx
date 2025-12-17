import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import WelcomeScreen from './components/WelcomeScreen';
import EnvelopeScreen from './components/EnvelopeScreen';
import MessageCards from './components/MessageCards';
import MusicSection from './components/MusicSection';
import AffirmationScreen from './components/AffirmationScreen';
import FinalLetter from './components/FinalLetter';
import FloatingParticles from './components/FloatingParticles';
import MusicPlayer from './components/MusicPlayer';

function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [restartCount, setRestartCount] = useState(0);

  const screens = [
    <LoadingScreen key="loading" onComplete={() => handleNext()} />,
    <WelcomeScreen key="welcome" onNext={() => handleNext()} />,
    <EnvelopeScreen key="envelope" onNext={() => handleNext()} />,
    <MessageCards key="messages" onNext={() => handleNext()} />,
    <MusicSection key="music" onNext={() => handleNext()} />,
    <AffirmationScreen key="affirmation" onNext={() => handleNext()} />,
    <FinalLetter key="final" onRestart={() => handleRestart()} />,
  ];

  const handleNext = () => {
    setCurrentScreen((prev) => Math.min(prev + 1, screens.length - 1));
  };

  const handleRestart = () => {
    setCurrentScreen(0);
    setRestartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-orange-50 to-peach-100 overflow-hidden relative">
      <FloatingParticles />
      <MusicPlayer key={restartCount} />

      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md mx-auto px-4">
          {screens.map((screen, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === currentScreen
                  ? 'opacity-100 translate-y-0 scale-100'
                  : index < currentScreen
                  ? 'opacity-0 -translate-y-full scale-95 pointer-events-none'
                  : 'opacity-0 translate-y-full scale-95 pointer-events-none'
              }`}
            >
              {screen}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
