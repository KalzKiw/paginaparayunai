import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROSTHETICS_DATA } from '../constants';

export const Carousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % PROSTHETICS_DATA.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? PROSTHETICS_DATA.length - 1 : prevIndex - 1
    );
  };

  // Auto-play functionality
  useEffect(() => {
    let interval: number;
    if (isAutoPlaying) {
      interval = window.setInterval(nextSlide, 4000); // 4 seconds
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section id="carousel" className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Nuestra <span className="text-orange-500">Galería</span>
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Explora nuestra variedad de modelos diseñados para diferentes necesidades y estilos de vida.
          </p>
        </div>

        <div className="relative group max-w-4xl mx-auto"
             onMouseEnter={() => setIsAutoPlaying(false)}
             onMouseLeave={() => setIsAutoPlaying(true)}>
          
          {/* Main Slide Display */}
          <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl bg-white border border-slate-200">
            {PROSTHETICS_DATA.map((item, index) => (
              <div
                key={item.id}
                className={`absolute w-full h-full transition-all duration-700 ease-in-out transform ${
                  index === currentIndex ? 'opacity-100 scale-100 translate-x-0' : 
                  index < currentIndex ? 'opacity-0 scale-95 -translate-x-full' : 
                  'opacity-0 scale-95 translate-x-full'
                }`}
              >
                {/* Image */}
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay with info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="border-l-4 border-orange-500 pl-4 transform transition-transform duration-500 translate-y-0">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-200 text-sm md:text-base max-w-lg">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/90 text-white hover:text-orange-600 p-2 rounded-full backdrop-blur-sm transition-all shadow-lg border border-white/20 hover:border-orange-500"
          >
            <ChevronLeft size={32} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/90 text-white hover:text-orange-600 p-2 rounded-full backdrop-blur-sm transition-all shadow-lg border border-white/20 hover:border-orange-500"
          >
            <ChevronRight size={32} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {PROSTHETICS_DATA.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-orange-500 w-8' : 'bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};