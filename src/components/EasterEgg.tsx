import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Flower2, Crown } from "lucide-react";

export default function EasterEgg() {
  const [keySequence, setKeySequence] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const targetSequence = "aye";

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      const newSequence = (keySequence + e.key.toLowerCase()).slice(-targetSequence.length);
      setKeySequence(newSequence);

      if (newSequence === targetSequence) {
        setShowMessage(true);
        setTimeout(() => setShowMessage(false), 5000);
      }
    };

    window.addEventListener("keypress", handleKeyPress);
    return () => window.removeEventListener("keypress", handleKeyPress);
  }, [keySequence]);

  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    icon: [Heart, Sparkles, Flower2, Crown][Math.floor(Math.random() * 4)],
  }));

  return (
    <AnimatePresence>
      {showMessage && (
        <>
          {particles.map((particle) => {
            const Icon = particle.icon;
            return (
              <motion.div
                key={particle.id}
                className="fixed pointer-events-none z-[9999]"
                initial={{
                  x: particle.x,
                  y: particle.y,
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  y: particle.y - 200,
                  scale: [0, 1.5, 0],
                  opacity: [1, 1, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2,
                  ease: "easeOut",
                }}
              >
                <Icon
                  className="text-pink-400 fill-pink-400"
                  size={32}
                />
              </motion.div>
            );
          })}

          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[9999] pointer-events-none"
          >
            <div className="bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 rounded-3xl p-12 shadow-2xl border-4 border-white max-w-2xl">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-center"
              >
                <Crown className="text-white fill-white mx-auto mb-6" size={80} />
              </motion.div>
              
              <h2 className="text-5xl font-bold text-white text-center mb-6">
                You Found the Secret! ✨
              </h2>
              
              <div className="space-y-4 text-white text-2xl text-center">
                <p className="font-bold">
                  Aye, you are absolutely wonderful!
                </p>
                <p>
                  You're beautiful, kind, smart, and perfect in every way! 💕
                </p>
                <p className="text-xl">
                  Never forget how special you truly are! 🌸
                </p>
              </div>

              <motion.div
                className="flex justify-center gap-6 mt-8"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {[Heart, Flower2, Sparkles, Crown].map((Icon, i) => (
                  <Icon
                    key={i}
                    className="text-white fill-white"
                    size={48}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
