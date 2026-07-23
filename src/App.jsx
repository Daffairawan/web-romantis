import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Music2, Heart, Star, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteConfig } from './config';
import './index.css';

// Component: Floating Particles
const FloatingParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate static hearts/petals that animate via Framer Motion
    const newParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // random start horizontal %
      y: Math.random() * 100 + 100, // start below screen
      duration: Math.random() * 10 + 10, // 10-20s duration
      delay: Math.random() * 10,
      size: Math.random() * 1.5 + 0.5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bottom-0 text-pink-400 opacity-60"
          initial={{ x: `${p.x}vw`, y: '100vh', scale: p.size, rotate: 0 }}
          animate={{
            y: '-10vh',
            x: `${p.x + (Math.random() * 10 - 5)}vw`,
            rotate: 360,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Heart fill="currentColor" size={20} />
        </motion.div>
      ))}
    </div>
  );
};

// Component: Music Player
const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(siteConfig.musicUrl);
    audioRef.current.loop = true;
    return () => {
      audioRef.current.pause();
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed top-6 right-6 z-50">
      <motion.button
        onClick={togglePlay}
        className="glass-card p-3 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          {isPlaying ? <Music className="text-pink-300" /> : <Music2 className="text-white/70" />}
        </motion.div>
      </motion.button>
    </div>
  );
};

// Component: Hero Section with Typewriter
const Hero = () => {
  const [text, setText] = useState("");
  const fullText = siteConfig.letterText;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 50); // typing speed
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative z-10 py-20">
      <motion.h1 
        className="text-4xl md:text-6xl text-center mb-8 romantic-text text-pink-300 drop-shadow-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {siteConfig.greeting}
      </motion.h1>
      <motion.div 
        className="glass-card max-w-2xl w-full p-8 md:p-12 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <p className="text-lg md:text-xl leading-relaxed text-white/90 min-h-[150px]">
          {text}
          <motion.span 
            animate={{ opacity: [1, 0] }} 
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-1 h-5 bg-pink-400 ml-1 translate-y-1"
          />
        </p>
      </motion.div>
    </section>
  );
};

// Component: Runaway Button
const RunawayButtonSection = () => {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [hasAgreed, setHasAgreed] = useState(false);
  const containerRef = useRef(null);

  const handleNoHover = () => {
    if (hasAgreed) return;
    
    // Calculate random position within constraints
    const newX = (Math.random() - 0.5) * 200; // -100 to 100px
    const newY = (Math.random() - 0.5) * 200; // -100 to 100px
    
    setNoPos({ x: newX, y: newY });
  };

  const handleYes = () => {
    setHasAgreed(true);
    const end = Date.now() + 3 * 1000;
    const colors = ['#ff758f', '#ffc3a0', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <section className="py-32 px-6 flex flex-col items-center justify-center relative z-10" ref={containerRef}>
      <motion.h2 
        className="text-3xl md:text-5xl mb-12 romantic-text text-center text-rose-300"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {siteConfig.questionText}
      </motion.h2>

      <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center min-h-[150px]">
        <motion.button
          onClick={handleYes}
          className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-4 px-10 rounded-full shadow-lg text-lg md:text-xl border border-pink-400/50"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {hasAgreed ? "I Love You Too! ❤️" : siteConfig.primaryButtonText}
        </motion.button>

        {!hasAgreed && (
          <motion.button
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            className="bg-white/10 backdrop-blur text-white/80 py-4 px-10 rounded-full font-semibold border border-white/20"
            animate={{ x: noPos.x, y: noPos.y }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {siteConfig.secondaryButtonText}
          </motion.button>
        )}
      </div>
    </section>
  );
};

// Component: Polaroid Gallery
const PolaroidGallery = () => {
  const [flippedId, setFlippedId] = useState(null);

  return (
    <section className="py-24 px-6 relative z-10 max-w-6xl mx-auto overflow-hidden">
      <motion.h2 
        className="text-4xl md:text-5xl text-center mb-16 romantic-text text-pink-200"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {siteConfig.galleryTitle}
      </motion.h2>

      {/* Swipeable / Scrollable container */}
      <div className="flex overflow-x-auto pb-12 pt-4 gap-8 px-4 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {siteConfig.polaroids.map((p, i) => (
          <motion.div
            key={p.id}
            className="min-w-[280px] md:min-w-[320px] snap-center perspective-1000"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
            onClick={() => setFlippedId(flippedId === p.id ? null : p.id)}
          >
            <motion.div 
              className="w-full relative preserve-3d cursor-pointer duration-500"
              animate={{ rotateY: flippedId === p.id ? 180 : 0 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front */}
              <div className="bg-white p-4 pb-16 rounded-sm shadow-xl backface-hidden absolute inset-0 h-[380px] md:h-[420px]">
                <div className="w-full h-full overflow-hidden bg-gray-200">
                  <img src={p.image} alt={p.caption} className="w-full h-full object-cover" />
                </div>
              </div>
              
              {/* Back */}
              <div 
                className="bg-amber-50 p-6 rounded-sm shadow-xl backface-hidden h-[380px] md:h-[420px] flex flex-col justify-center items-center text-center rotate-y-180 text-gray-800"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="romantic-text text-3xl mb-4 text-rose-600">{p.date}</div>
                <p className="font-medium text-lg">{p.caption}</p>
                <Heart className="text-rose-400 mt-6" fill="currentColor" />
              </div>
            </motion.div>
            <div className="h-[380px] md:h-[420px]"></div> {/* Spacer for absolute positioning */}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// Component: Reasons Generator
const ReasonsGenerator = () => {
  const [currentIndex, setCurrentIndex] = useState(-1);

  const showNextReason = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * siteConfig.reasons.length);
    } while (nextIndex === currentIndex && siteConfig.reasons.length > 1);
    setCurrentIndex(nextIndex);
  };

  return (
    <section className="py-32 px-6 flex flex-col items-center justify-center relative z-10">
      <motion.h2 
        className="text-4xl text-center mb-8 romantic-text text-pink-300"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {siteConfig.reasonsTitle}
      </motion.h2>

      <motion.button
        onClick={showNextReason}
        className="glass-card px-8 py-4 flex items-center gap-3 text-lg font-medium hover:bg-white/20 transition-all active:scale-95 mb-12 group"
        whileHover={{ scale: 1.05 }}
      >
        <Sparkles className="text-yellow-300 group-hover:rotate-12 transition-transform" />
        {siteConfig.reasonsButtonText} {currentIndex === -1 ? '1' : Math.floor(Math.random() * 100) + 1}
      </motion.button>

      <div className="h-32 flex items-center justify-center w-full max-w-xl">
        <AnimatePresence mode="wait">
          {currentIndex !== -1 && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="text-2xl md:text-3xl text-center font-medium italic text-white/90 drop-shadow-md px-4"
            >
              "{siteConfig.reasons[currentIndex]}"
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

// Footer
const Footer = () => (
  <footer className="py-8 text-center text-white/50 text-sm relative z-10">
    <p>Made with <Heart className="inline w-4 h-4 text-rose-500 fill-current mx-1 animate-pulse" /> for you.</p>
  </footer>
);

export default function App() {
  return (
    <div className="relative min-h-screen bg-slate-950 font-sans selection:bg-pink-500/30">
      <FloatingParticles />
      <MusicPlayer />
      
      <main className="max-w-7xl mx-auto">
        <Hero />
        <RunawayButtonSection />
        <PolaroidGallery />
        <ReasonsGenerator />
      </main>

      <Footer />
    </div>
  );
}
