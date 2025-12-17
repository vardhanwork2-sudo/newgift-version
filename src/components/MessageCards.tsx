import { useState } from 'react';
import { ChevronRight, Heart } from 'lucide-react';

interface MessageCardsProps {
  onNext: () => void;
}

const messages = [
  "I may have been a little dumb sometimes 😅",
  "But I care about you more than you know 💕",
  "Your smile is my favorite thing in the world 🌸",
  "I'm so lucky to have you in my life ✨",
  "Thank you for being patient with me 🥺",
  "You make every day brighter just by existing 🌟",
];

const MessageCards = ({ onNext }: MessageCardsProps) => {
  const [currentCard, setCurrentCard] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const handleNext = () => {
    if (currentCard < messages.length - 1) {
      setDirection('left');
      setTimeout(() => {
        setCurrentCard(currentCard + 1);
        setDirection('right');
      }, 300);
    } else {
      onNext();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">
          A Few Things... 💭
        </h1>
        <p className="text-orange-300 text-lg md:text-xl font-handwriting italic">
          Swipe through my thoughts
        </p>
      </div>

      <div className="relative w-full max-w-md h-80 mb-8">
        {messages.map((message, index) => {
          const isActive = index === currentCard;
          const isPrev = index < currentCard;
          const isNext = index > currentCard;

          return (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-500 ease-out ${
                isActive
                  ? 'opacity-100 scale-100 z-30 translate-x-0'
                  : isPrev
                  ? 'opacity-0 scale-90 z-10 -translate-x-full pointer-events-none'
                  : 'opacity-0 scale-90 z-10 translate-x-full pointer-events-none'
              }`}
            >
              <div className="bg-gradient-to-br from-pink-100 via-orange-50 to-cream-100 rounded-3xl p-8 shadow-2xl h-full flex flex-col items-center justify-center border-4 border-pink-200 relative transform hover:scale-105 transition-transform">
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-pink-300 to-orange-300 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <Heart className="w-8 h-8 text-white fill-white" />
                </div>

                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-orange-300 to-yellow-300 rounded-full animate-pulse" />

                <p className="text-2xl md:text-3xl text-gray-700 text-center font-medium leading-relaxed">
                  {message}
                </p>

                <div className="absolute bottom-4 right-4 text-sm text-pink-300 font-handwriting">
                  {index + 1} / {messages.length}
                </div>

                <div className="absolute top-6 left-6 animate-float">
                  <span className="text-2xl">✨</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleNext}
        className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white text-xl md:text-2xl font-bold py-4 px-10 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3"
      >
        {currentCard < messages.length - 1 ? 'Next' : 'Continue'}
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="flex gap-2 mt-6">
        {messages.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentCard
                ? 'w-8 bg-pink-400'
                : index < currentCard
                ? 'w-2 bg-pink-200'
                : 'w-2 bg-gray-300'
            }`}
          />
        ))}
      </div>

      <div className="absolute top-20 right-8 animate-float">
        <span className="text-3xl">💖</span>
      </div>
      <div className="absolute bottom-32 left-8 animate-float" style={{ animationDelay: '1.5s' }}>
        <span className="text-3xl">🌸</span>
      </div>
    </div>
  );
};

export default MessageCards;
