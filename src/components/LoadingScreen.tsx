import { Heart, Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="relative mb-8 animate-bounce">
        <div className="w-48 h-48 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-300 to-orange-300 rounded-full opacity-20 animate-pulse" />
          <div className="absolute inset-8 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Heart className="w-24 h-24 text-pink-400 fill-pink-400 animate-pulse" />
          </div>
        </div>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-pink-500 text-center mb-4">
        Loading something special for you...
      </h2>

      <button
        onClick={onComplete}
        className="mt-8 bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white text-xl md:text-2xl font-bold py-4 px-8 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
      >
        Continue <Sparkles className="w-6 h-6" />
      </button>

      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-12 bg-white rounded-full opacity-60" />
      </div>
      <div className="absolute top-32 right-16 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-20 h-14 bg-white rounded-full opacity-60" />
      </div>
      <div className="absolute bottom-40 left-16 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-14 h-10 bg-white rounded-full opacity-60" />
      </div>
    </div>
  );
};

export default LoadingScreen;
