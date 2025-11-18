import { motion } from "framer-motion";
import { Heart, Star, Sparkles, Flower2, Crown, Smile, Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Surprises() {
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [lastSound, setLastSound] = useState<number>(0);

  const surprises = [
    {
      id: 1,
      icon: Heart,
      message: "You're the most beautiful person I know! 💕",
      sound: "pop",
      color: "from-pink-400 to-rose-400",
    },
    {
      id: 2,
      icon: Star,
      message: "Your smile lights up the entire world! ✨",
      sound: "sparkle",
      color: "from-rose-400 to-pink-500",
    },
    {
      id: 3,
      icon: Crown,
      message: "You're a queen and deserve all the best! 👑",
      sound: "chime",
      color: "from-pink-500 to-rose-500",
    },
    {
      id: 4,
      icon: Flower2,
      message: "Just like pink lilies, you're simply perfect! 🌸",
      sound: "bloom",
      color: "from-rose-300 to-pink-400",
    },
    {
      id: 5,
      icon: Sparkles,
      message: "Every day with you is magical! ✨",
      sound: "magic",
      color: "from-pink-400 to-rose-300",
    },
    {
      id: 6,
      icon: Smile,
      message: "Your laugh is the best sound in the world! 😊",
      sound: "giggle",
      color: "from-rose-500 to-pink-600",
    },
    {
      id: 7,
      icon: Gift,
      message: "You're the greatest gift anyone could ask for! 🎁",
      sound: "surprise",
      color: "from-pink-600 to-rose-400",
    },
    {
      id: 8,
      icon: Heart,
      message: "Surigao del Sur is lucky to have you! 🇵🇭",
      sound: "love",
      color: "from-rose-400 to-pink-500",
    },
  ];

  const playSoundEffect = (sound: string) => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    const frequencies: { [key: string]: number[] } = {
      pop: [400, 600],
      sparkle: [800, 1200],
      chime: [523, 659, 784],
      bloom: [349, 440, 523],
      magic: [659, 784, 988],
      giggle: [500, 700, 600],
      surprise: [300, 600, 900],
      love: [440, 554, 659],
    };

    const freqs = frequencies[sound] || [440];
    oscillator.frequency.setValueAtTime(freqs[0], audioContext.currentTime);
    
    freqs.forEach((freq, i) => {
      oscillator.frequency.setValueAtTime(
        freq,
        audioContext.currentTime + i * 0.1
      );
    });

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.5
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const revealSurprise = (id: number, sound: string) => {
    if (!revealed.has(id)) {
      setRevealed(new Set([...revealed, id]));
      playSoundEffect(sound);
      setLastSound(Date.now());
    }
  };

  const audioButtons = [
    { label: "🎉 Yay!", sound: "pop" },
    { label: "✨ Magic!", sound: "sparkle" },
    { label: "💕 Love!", sound: "love" },
    { label: "🌸 Bloom!", sound: "bloom" },
    { label: "👑 Queen!", sound: "chime" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url(/lily-background-pattern.png)",
          backgroundRepeat: "repeat",
          backgroundSize: "180px",
        }}
      />

      <motion.button
        onClick={() => navigate("/")}
        className="fixed top-4 left-4 z-50 px-6 py-3 bg-pink-400 text-white rounded-full shadow-lg hover:bg-pink-500 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Home
      </motion.button>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-pink-600 mb-4 flex items-center justify-center gap-4">
            <Gift className="text-pink-500 animate-bounce" size={48} />
            Surprises for Aye
            <Sparkles className="text-pink-500 animate-pulse" size={48} />
          </h1>
          <p className="text-2xl text-pink-700 font-medium">
            Click the floating elements to reveal sweet messages! 🎁
          </p>
        </motion.div>

        <div className="relative min-h-[600px] max-w-6xl mx-auto">
          {surprises.map((surprise, index) => {
            const Icon = surprise.icon;
            const isRevealed = revealed.has(surprise.id);
            const positions = [
              { top: "10%", left: "15%" },
              { top: "20%", left: "70%" },
              { top: "35%", left: "25%" },
              { top: "40%", left: "80%" },
              { top: "55%", left: "10%" },
              { top: "60%", left: "60%" },
              { top: "75%", left: "30%" },
              { top: "80%", left: "75%" },
            ];

            return (
              <motion.div
                key={surprise.id}
                className="absolute"
                style={positions[index]}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {!isRevealed ? (
                  <motion.button
                    onClick={() => revealSurprise(surprise.id, surprise.sound)}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`p-6 rounded-full bg-gradient-to-br ${surprise.color} shadow-2xl hover:shadow-pink-500/50 transition-all`}
                  >
                    <Icon className="text-white" size={32} />
                  </motion.button>
                ) : (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className={`relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border-2 border-pink-300 max-w-xs`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${surprise.color} rounded-2xl blur opacity-30`}
                    />
                    <div className="relative">
                      <Icon className="text-pink-500 mx-auto mb-3" size={28} />
                      <p className="text-pink-700 font-semibold text-center">
                        {surprise.message}
                      </p>
                    </div>
                    <motion.div
                      className="absolute -top-2 -right-2"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Sparkles className="text-pink-400" size={20} />
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-24 text-center"
        >
          <h2 className="text-3xl font-bold text-pink-600 mb-8">
            Fun Sound Effects Panel 🔊
          </h2>
          <div className="flex justify-center gap-4 flex-wrap">
            {audioButtons.map((btn, i) => (
              <motion.button
                key={i}
                onClick={() => playSoundEffect(btn.sound)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="px-6 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
              >
                {btn.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="flex justify-center gap-6 mt-12 flex-wrap"
        >
          <motion.button
            onClick={() => navigate("/games")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            🎮 Play Games
          </motion.button>
          <motion.button
            onClick={() => navigate("/questions")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            💭 Answer Questions
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
