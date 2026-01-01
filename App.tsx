
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, TimeLeft, GannaFact } from './types';
import { fetchGannaFact } from './services/geminiService';
import StarryBackground from './components/StarryBackground';
import StylizedTree from './components/StylizedTree';
import FireworkDisplay from './components/FireworkDisplay';
import { Calendar, Info, Heart } from 'lucide-react';

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [appState, setAppState] = useState<AppState>(AppState.COUNTDOWN);
  const [fact, setFact] = useState<GannaFact | null>(null);
  const [loadingFact, setLoadingFact] = useState(false);

  const calculateTimeLeft = useCallback((): TimeLeft => {
    const now = new Date();
    let year = now.getFullYear();
    
    // Ethiopian Christmas is January 7th
    let target = new Date(year, 0, 7);
    
    // If it's already past Jan 7 this year, set target for next year
    if (now > target && now.getDate() !== 7) {
      target = new Date(year + 1, 0, 7);
    }

    const difference = +target - +now;
    
    // Check if it's currently January 7th
    if (now.getMonth() === 0 && now.getDate() === 7) {
      if (appState !== AppState.HOLIDAY) setAppState(AppState.HOLIDAY);
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    } else {
      if (appState !== AppState.COUNTDOWN) setAppState(AppState.COUNTDOWN);
    }

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }, [appState]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  useEffect(() => {
    const loadFact = async () => {
      setLoadingFact(true);
      const data = await fetchGannaFact();
      setFact(data);
      setLoadingFact(false);
    };
    loadFact();
  }, []);

  const Unit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-xl p-4 min-w-[100px] border border-white/20 shadow-xl transform transition-transform hover:scale-105">
      <span className="text-4xl md:text-5xl font-bold text-yellow-400 font-serif mb-1">
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-xs uppercase tracking-widest text-blue-100 font-semibold">{label}</span>
    </div>
  );

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-white overflow-hidden">
      <StarryBackground />
      
      {appState === AppState.HOLIDAY && <FireworkDisplay />}

      <main className="relative z-10 flex flex-col items-center max-w-4xl w-full text-center">
        <StylizedTree />

        {appState === AppState.COUNTDOWN ? (
          <div className="space-y-8 animate-fade-in">
            <header className="space-y-2">
              <h2 className="text-yellow-500 font-semibold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-2">
                <Calendar size={16} /> Countdown to Celebration
              </h2>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white drop-shadow-2xl">
                Ethiopian Christmas
              </h1>
            </header>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              <Unit value={timeLeft.days} label="Days" />
              <Unit value={timeLeft.hours} label="Hours" />
              <Unit value={timeLeft.minutes} label="Minutes" />
              <Unit value={timeLeft.seconds} label="Seconds" />
            </div>

            <p className="text-blue-200/80 italic text-lg max-w-lg mx-auto">
              Join millions in celebrating the birth of Christ on January 7th.
            </p>
          </div>
        ) : (
          <div className="space-y-6 animate-bounce-slow">
            <h1 className="text-7xl md:text-9xl font-serif font-bold text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]">
              Merry Christmas!
            </h1>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">
              መልካም ገና!
            </h2>
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl max-w-2xl mx-auto">
              <p className="text-2xl font-serif text-yellow-200">
                May your holiday be filled with peace, joy, and the blessings of the season.
              </p>
            </div>
          </div>
        )}

        {/* Dynamic Fact Section */}
        <div className="mt-16 w-full max-w-xl">
          <div className="bg-[#112240]/60 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-inner text-left">
            <h3 className="text-yellow-500 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Info size={16} /> Holiday Traditions
            </h3>
            {loadingFact ? (
              <div className="animate-pulse flex space-y-3 flex-col">
                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                <div className="h-4 bg-white/10 rounded w-full"></div>
                <div className="h-4 bg-white/10 rounded w-5/6"></div>
              </div>
            ) : (
              <div className="space-y-4">
                <h4 className="text-xl font-bold font-serif text-white">{fact?.title}</h4>
                <p className="text-blue-100/80 leading-relaxed text-sm">
                  {fact?.description}
                </p>
                <div className="pt-2 border-t border-white/10">
                  <span className="text-yellow-400 font-bold text-lg">{fact?.amharic}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <footer className="mt-12 text-blue-300/40 text-xs tracking-widest uppercase flex flex-col items-center gap-2">
          <div className="flex items-center gap-1">
            Created with <Heart size={10} className="text-red-500 fill-current" /> by Dagim Hassen
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
