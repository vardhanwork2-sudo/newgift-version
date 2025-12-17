import { Heart, Sparkles } from 'lucide-react';

interface AffirmationScreenProps {
  onNext: () => void;
}

const AffirmationScreen = ({ onNext }: AffirmationScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="w-full max-w-md">
        <div className="bg-gradient-to-br from-pink-100 via-orange-50 to-cream-100 rounded-3xl p-8 md:p-10 shadow-2xl border-4 border-pink-200 relative animate-scale-in">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full flex items-center justify-center shadow-xl animate-bounce">
            <Heart className="w-10 h-10 text-white fill-white" />
          </div>

          <div className="text-center mt-8 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-700 leading-relaxed mb-6">
              "Even when you're upset, you're still my favorite person"
            </h2>

            <div className="flex justify-center items-center gap-2 text-pink-400">
              <Heart className="w-8 h-8 fill-pink-400" />
              <Heart className="w-6 h-6 fill-pink-300" />
              <Heart className="w-8 h-8 fill-pink-400" />
            </div>
          </div>

          <div className="flex justify-center mb-8">
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-orange-200 rounded-full animate-pulse" />
              <div className="absolute inset-4 bg-gradient-to-br from-pink-300 to-orange-300 rounded-full flex items-center justify-center">
                <span className="text-7xl">🥰</span>
              </div>
            </div>
          </div>

          <div className="text-center space-y-3">
            <p className="text-xl md:text-2xl text-gray-600 font-handwriting italic">
              No matter what happens...
            </p>
            <p className="text-xl md:text-2xl text-gray-600 font-handwriting italic">
              You'll always be special to me
            </p>
          </div>

          <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full animate-wiggle flex items-center justify-center shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>

          <div className="absolute top-8 -left-4 w-12 h-12 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full animate-float" />

          <div className="absolute top-1/3 -right-3 animate-float" style={{ animationDelay: '1s' }}>
            <span className="text-3xl">💕</span>
          </div>
        </div>

        <button
          onClick={onNext}
          className="w-full mt-8 bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white text-xl md:text-2xl font-bold py-4 px-8 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
        >
          Next <Sparkles className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute top-16 left-12 animate-float">
        <span className="text-4xl">✨</span>
      </div>
      <div className="absolute bottom-32 right-12 animate-float" style={{ animationDelay: '1.5s' }}>
        <span className="text-4xl">🌟</span>
      </div>
    </div>
  );
};

export default AffirmationScreen;
