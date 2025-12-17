import { useState } from 'react';
import { Mail, ChevronRight } from 'lucide-react';

interface EnvelopeScreenProps {
  onNext: () => void;
}

const EnvelopeScreen = ({ onNext }: EnvelopeScreenProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleEnvelopeClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => {
        setShowLetter(true);
      }, 800);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="text-center mb-8 animate-fade-in">
        <p className="text-orange-400 text-xl md:text-2xl font-handwriting italic mb-2">
          Straight from my heart
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-orange-500 flex items-center justify-center gap-3">
          A Little Note <Mail className="w-12 h-12 text-pink-500 fill-pink-500" />
        </h1>
      </div>

      <div className="relative w-full max-w-lg" onClick={handleEnvelopeClick}>
        <div className="relative z-20 cursor-pointer">
          <div
            className={`bg-gradient-to-br from-orange-200 to-orange-300 rounded-lg shadow-2xl transition-all duration-800 ${
              isOpen ? 'scale-105' : 'scale-100 hover:scale-105'
            }`}
            style={{ aspectRatio: '1.4/1' }}
          >
            <div className="relative w-full h-full overflow-hidden rounded-lg">
              <div
                className={`absolute inset-0 bg-gradient-to-br from-orange-300 to-orange-400 transition-transform duration-800 origin-top ${
                  isOpen ? '-translate-y-full' : 'translate-y-0'
                }`}
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 40%)',
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-2 bg-orange-500/30" />
              </div>

              <div
                className={`absolute inset-0 bg-gradient-to-br from-cream-100 to-yellow-50 border-4 border-orange-300 rounded-lg transition-all duration-800 ${
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                {showLetter && (
                  <div className="p-6 h-full flex flex-col animate-fade-in">
                    <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-orange-200">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-300 to-pink-300 rounded-full" />
                      <h3 className="text-xl md:text-2xl font-bold text-gray-700">Hey My Favorite Person</h3>
                    </div>

                    <div className="flex-1 overflow-y-auto text-gray-600 text-base md:text-lg leading-relaxed font-handwriting space-y-3">
                      <p>Hey love, I may have messed up a bit. I never meant to hurt you, sometimes my brain trips over my heart.</p>

                      <p>What I *do* know for sure is how much you matter to me. You're incredibly special to me and I hate the idea of being the reason you felt anything less than loved.</p>

                      <p>Thank you for being you. I love that makes you smile even just a little.</p>

                      <p className="text-right italic text-pink-500 mt-6">Always, ❤️</p>
                    </div>

                    <div className="absolute top-4 right-4 animate-bounce">
                      <span className="text-2xl">💕</span>
                    </div>
                  </div>
                )}
              </div>

              <div
                className={`absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-br from-orange-200 to-orange-300 transition-transform duration-800 ${
                  isOpen ? 'translate-y-2' : 'translate-y-0'
                }`}
                style={{
                  clipPath: 'polygon(0 40%, 50% 100%, 100% 40%, 100% 100%, 0 100%)',
                }}
              />

            </div>
          </div>
        </div>

        {!isOpen && (
          <p className="text-center text-orange-400 text-lg md:text-xl mt-6 animate-pulse font-handwriting">
            Tap the envelope to open ✨
          </p>
        )}

        {isOpen && showLetter && (
          <div className="mt-6">
            <button
              onClick={onNext}
              className="w-full bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white text-xl md:text-2xl font-bold py-4 px-8 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Next <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>

      <div className="absolute top-1/4 right-8 animate-float">
        <span className="text-4xl">💕</span>
      </div>
      <div className="absolute bottom-1/4 left-8 animate-float" style={{ animationDelay: '1s' }}>
        <span className="text-4xl">💝</span>
      </div>
    </div>
  );
};

export default EnvelopeScreen;
