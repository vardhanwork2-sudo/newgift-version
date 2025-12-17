import { useState } from 'react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

interface FinalLetterProps {
  onRestart: () => void;
}

const FinalLetter = ({ onRestart }: FinalLetterProps) => {
  const [isSealed, setIsSealed] = useState(false);

  const handleSeal = () => {
    setIsSealed(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      {!isSealed ? (
        <>
          <div className="text-center mb-6 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">
              One Last Thing...
            </h1>
            <p className="text-orange-300 text-xl md:text-2xl font-handwriting italic">
              A final love letter 💌
            </p>
          </div>

          <div className="w-full max-w-lg bg-gradient-to-br from-pink-100 via-orange-50 to-cream-100 rounded-3xl p-6 md:p-8 shadow-2xl border-4 border-pink-200 mb-6 animate-slide-up">
            <div className="bg-gradient-to-r from-pink-200 to-orange-200 rounded-2xl p-4 mb-4 shadow-inner">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-700 flex items-center gap-2">
                Final Love Letter <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
              </h2>
            </div>

            <div className="max-h-96 overflow-y-auto space-y-4 text-gray-600 text-base md:text-lg leading-relaxed font-handwriting pr-2">
              <p className="text-xl md:text-2xl font-bold text-gray-700 mb-4">
                Hey My Favorite Person
              </p>

              <p>
                Hey love, I may have messed up a bit. I never meant to hurt you, sometimes my brain trips over my heart.
              </p>

              <p>
                What I *do* know for sure is how much you matter to me. You're incredibly special to me and I hate the idea of being the reason you felt anything less than loved.
              </p>

              <p>
                Thank you for being you. I love that makes you smile even just a little.
              </p>

              <p className="text-right italic text-pink-500 mt-8 text-xl">
                Always,
              </p>
              <p className="text-right text-2xl">
                ❤️
              </p>
              <p className="text-right text-2xl">
                💕
              </p>
            </div>
          </div>

          <div className="flex gap-4 w-full max-w-md">
            <button
              onClick={handleSeal}
              className="flex-1 bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white text-lg md:text-xl font-bold py-4 px-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Seal It <Heart className="w-5 h-5" />
            </button>

            <button
              onClick={onRestart}
              className="flex-1 bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white text-lg md:text-xl font-bold py-4 px-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Restart <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center animate-scale-in">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-300 to-orange-300 rounded-full blur-3xl opacity-50 animate-pulse" />

            <div className="relative bg-gradient-to-br from-pink-100 to-orange-100 rounded-full p-12 md:p-16 shadow-2xl border-8 border-pink-300">
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-pink-500 mt-8 mb-4 text-center">
            Sealed with Love
          </h2>

          <p className="text-xl md:text-2xl text-gray-600 text-center mb-8 font-handwriting max-w-md">
            Thank you for reading through everything. You're amazing! 💕
          </p>

          <button
            onClick={onRestart}
            className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white text-xl md:text-2xl font-bold py-4 px-10 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3"
          >
            Experience Again <Sparkles className="w-6 h-6" />
          </button>

          <div className="fixed inset-0 pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: '-10%',
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`,
                }}
              >
                {['❤️', '💕', '💖', '✨', '🌸', '💝'][Math.floor(Math.random() * 6)]}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="absolute top-20 right-8 animate-float">
        <span className="text-4xl">💌</span>
      </div>
      <div className="absolute bottom-32 left-8 animate-float" style={{ animationDelay: '1s' }}>
        <span className="text-4xl">💝</span>
      </div>
    </div>
  );
};

export default FinalLetter;
