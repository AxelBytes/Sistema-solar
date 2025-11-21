import { useState, useEffect } from 'react';
import { Stars } from 'lucide-react';

export default function WelcomeBanner() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 backdrop-blur-md overflow-hidden">
      {/* Animated background stars */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: Math.random() * 0.7 + 0.3,
              animationDuration: Math.random() * 2 + 2 + 's',
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center animate-fade-in">
        {/* Stars icon animation */}
        <div className="animate-bounce">
          <Stars className="w-16 h-16 text-yellow-300" strokeWidth={1.5} />
        </div>

        {/* Main title */}
        <h1 className="text-6xl md:text-7xl font-bold">
          <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400 bg-clip-text text-transparent">
            Sistema Solar
          </span>
        </h1>

        {/* Decorative line */}
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent rounded-full" />

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-purple-200 font-light tracking-wide">
          Creado por{' '}
          <span className="font-semibold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
            Lionel Adams
          </span>
        </p>

        {/* Loading indicator */}
        <div className="mt-8 flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"
              style={{
                animationDelay: i * 0.2 + 's',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
