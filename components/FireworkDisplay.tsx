
import React, { useEffect } from 'react';
// We use a script tag to load confetti if not bundled, but here we can assume standard confetti availability or use a simple imitation.
// For this environment, I'll implement a simple CSS/JS particle system if needed, or assume window.confetti.

const FireworkDisplay: React.FC = () => {
  useEffect(() => {
    // Inject confetti script if not present
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
    script.async = true;
    script.onload = () => {
      const duration = 15 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // @ts-ignore
        window.confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#006241', '#FECC00', '#EF3340'], // Ethiopian Flag Colors
        });
        // @ts-ignore
        window.confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#006241', '#FECC00', '#EF3340'],
        });
      }, 250);

      return () => clearInterval(interval);
    };
    document.body.appendChild(script);
  }, []);

  return null;
};

export default FireworkDisplay;
