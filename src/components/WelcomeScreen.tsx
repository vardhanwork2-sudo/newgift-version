import { Heart, Sparkles } from 'lucide-react';

interface WelcomeScreenProps {
  onNext: () => void;
}

const WelcomeScreen = ({ onNext }: WelcomeScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="text-right w-full mb-4 animate-fade-in">
        <p className="text-orange-400 text-lg font-handwriting italic">
          welcome to my little thought...
        </p>
      </div>

      <h1 className="text-6xl md:text-7xl font-bold text-orange-500 mb-8 animate-scale-in flex items-center gap-3">
        Hey You <Heart className="w-16 h-16 text-pink-500 fill-pink-500 animate-pulse" />
      </h1>

      <div className="absolute top-24 right-8">
        <div className="w-16 h-16 bg-orange-300 rounded-full" />
      </div>

      <div className="absolute top-10 left-1/4">
        <div className="w-8 h-8 bg-yellow-200 rounded-full" />
      </div>

      <div className="bg-gradient-to-br from-cream-50 to-orange-50 rounded-3xl p-8 shadow-2xl max-w-sm w-full backdrop-blur-sm bg-white/80 border-4 border-orange-200 animate-slide-up relative">
        <div className="absolute -top-3 -left-3 flex gap-1.5">
          <div className="w-4 h-4 bg-red-400 rounded-full" />
          <div className="w-4 h-4 bg-yellow-400 rounded-full" />
          <div className="w-4 h-4 bg-green-400 rounded-full" />
        </div>

        <div className="absolute -top-6 -right-6 animate-bounce">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-300 to-pink-300 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-3xl">🍍</span>
          </div>
        </div>

        <div className="absolute -bottom-8 -left-8 animate-wiggle">
          <div className="w-20 h-20 bg-gradient-to-br from-pink-200 to-purple-200 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-12">
            <span className="text-4xl">🐱</span>
          </div>
        </div>

        <p className="text-gray-600 text-xl md:text-2xl leading-relaxed text-center mb-8 font-medium">
          I wanted to do a tiny something because you mean a lot to me.
        </p>

        <p className="text-orange-400 text-base md:text-lg text-center mb-6 font-handwriting italic">
          Tap below, okay? ✨
        </p>

        <button
          onClick={onNext}
          className="w-full bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white text-xl md:text-2xl font-bold py-4 px-8 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
        >
          Open This <Sparkles className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
