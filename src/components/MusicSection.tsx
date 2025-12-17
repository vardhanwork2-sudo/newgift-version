import { ChevronRight, ImageIcon } from 'lucide-react';
import image1 from '../images/WhatsApp Image 2025-12-16 at 23.10.47_b665036a.jpg';
import image2 from '../images/WhatsApp Image 2025-12-16 at 23.10.47_c7fa6dfd.jpg';
import image3 from '../images/WhatsApp Image 2025-12-16 at 23.10.48_314594b5.jpg';

interface MusicSectionProps {
  onNext: () => void;
}

const images = [
  {
    src: image1,
    alt: 'Memory 1',
  },
  {
    src: image2,
    alt: 'Memory 2',
  },
  {
    src: image3,
    alt: 'Memory 3',
  },
];

const MusicSection = ({ onNext }: MusicSectionProps) => {

  return (
    <div className="flex flex-col items-center justify-start min-h-screen p-6 pt-20">
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-2 flex items-center justify-center gap-3">
          Our Memories <ImageIcon className="w-12 h-12 text-pink-500" />
        </h1>
        <p className="text-orange-300 text-lg md:text-xl font-handwriting italic">
          Pictures that capture our moments
        </p>
      </div>

      <div className="w-full max-w-md space-y-4 mb-8">
        {images.map((image, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-pink-100 to-orange-100 rounded-2xl p-6 shadow-lg border-4 border-pink-200 transition-all duration-300 hover:scale-105"
            style={{
              animationDelay: `${index * 150}ms`,
            }}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-48 object-cover rounded-xl shadow-inner"
            />
          </div>
        ))}
      </div>

      <button
        onClick={onNext}
        className="fixed right-6 top-1/2 -translate-y-1/2 bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white text-xl md:text-2xl font-bold py-4 px-10 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3 z-50"
      >
        Next <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute top-16 right-12 animate-bounce">
        <span className="text-4xl">📸</span>
      </div>
      <div className="absolute bottom-24 left-12 animate-bounce" style={{ animationDelay: '500ms' }}>
        <span className="text-4xl">💕</span>
      </div>
    </div>
  );
};

export default MusicSection;
