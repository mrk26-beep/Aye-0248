import { motion } from "framer-motion";
import { Heart, Flower2, Sparkles, Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Letter() {
  const navigate = useNavigate();
  const [revealSurprise, setRevealSurprise] = useState(false);

  const fallingLilies = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 8 + Math.random() * 8,
    x: Math.random() * 100,
    size: 20 + Math.random() * 30,
  }));

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url(/lily-background-pattern.png)",
          backgroundRepeat: "repeat",
          backgroundSize: "250px",
        }}
      />

      {fallingLilies.map((lily) => (
        <motion.div
          key={lily.id}
          className="absolute pointer-events-none"
          style={{ left: `${lily.x}%` }}
          initial={{ y: -100, rotate: 0, opacity: 0 }}
          animate={{
            y: "100vh",
            rotate: 360,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: lily.duration,
            delay: lily.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Flower2
            className="text-pink-400"
            size={lily.size}
            style={{ filter: "drop-shadow(0 2px 4px rgba(236, 72, 153, 0.3))" }}
          />
        </motion.div>
      ))}

      <motion.button
        onClick={() => navigate("/")}
        className="fixed top-4 left-4 z-50 px-6 py-3 bg-pink-400 text-white rounded-full shadow-lg hover:bg-pink-500 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Home
      </motion.button>

      <div className="relative z-10 container mx-auto px-4 py-20 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Heart className="text-pink-500 fill-pink-500" size={64} />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-pink-600 mb-4">
            A Letter for Aye
          </h1>
          <p className="text-2xl text-pink-700 font-medium">
            Written with love, just for you 💕
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-16 shadow-2xl border-4 border-pink-300 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="prose prose-pink max-w-none"
          >
            <div className="text-pink-700 space-y-6 text-lg md:text-xl leading-relaxed">
              <p className="font-medium">Dear Aye,</p>

              <p>
                From the moment I thought of you, I knew you were someone truly special.
                You are Darren Mae, the cutest girl from Surigao del Sur, Mindanao, Philippines,
                and this entire website is a testament to just how wonderful you are.
              </p>

              <p>
                Your beauty goes beyond what the eyes can see. It's in your kindness, your smile,
                the way you light up every room you enter, and the warmth you bring to everyone
                around you. You are like the pink lilies you love so much - graceful, beautiful,
                and absolutely perfect.
              </p>

              <p>
                I hope this website brings a smile to your face, because your smile is one of
                the most precious things in this world. Every song, every game, every surprise,
                and every word here was carefully crafted with you in mind.
              </p>

              <p>
                Remember that you are:
              </p>

              <ul className="list-none space-y-3 my-6">
                {[
                  "✨ Absolutely beautiful inside and out",
                  "💕 Incredibly kind and caring",
                  "👑 Worthy of all the best things in life",
                  "🌟 Capable of achieving anything you dream of",
                  "🌸 Perfect exactly as you are",
                  "💖 Loved and appreciated beyond measure",
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 + i * 0.2 }}
                    className="text-pink-600 font-medium"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>

              <p>
                Never forget how special you are, Aye. The world is brighter because you're in it.
                Surigao del Sur is blessed to call you one of their own, and anyone lucky enough
                to know you is truly fortunate.
              </p>

              <p>
                Keep shining, keep smiling, and keep being the amazing person you are.
                You deserve all the happiness, love, and magic this world has to offer.
              </p>

              <p className="font-semibold text-pink-600 mt-8">
                With all my heart,
              </p>
              <p className="font-bold text-pink-600 text-2xl">
                Someone who thinks you're wonderful 💕
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
            className="mt-12 pt-8 border-t-2 border-pink-200"
          >
            {!revealSurprise ? (
              <motion.button
                onClick={() => setRevealSurprise(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-6 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-2xl font-bold rounded-2xl shadow-xl hover:shadow-pink-500/50 transition-all flex items-center justify-center gap-3"
              >
                <Gift size={32} />
                Reveal Special Surprise
                <Gift size={32} />
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 1 }}
                className="bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 rounded-2xl p-12 text-center text-white shadow-2xl"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="mx-auto mb-6" size={64} />
                </motion.div>
                <h3 className="text-4xl font-bold mb-6">
                  You Are Extraordinary! ✨
                </h3>
                <p className="text-2xl mb-4">
                  Aye, you are one in a million. Actually, one in seven billion!
                </p>
                <p className="text-xl">
                  This website was made to celebrate YOU and everything that makes you amazing.
                  Never forget how special you truly are! 🌸💕
                </p>
                <motion.div
                  className="mt-8 flex justify-center gap-4"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {[Heart, Flower2, Sparkles].map((Icon, i) => (
                    <Icon
                      key={i}
                      className="text-white fill-white"
                      size={40}
                    />
                  ))}
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 1 }}
          className="flex justify-center gap-6 mt-12 flex-wrap"
        >
          <motion.button
            onClick={() => navigate("/about")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            💕 About You
          </motion.button>
          <motion.button
            onClick={() => navigate("/music")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            🎵 Your Songs
          </motion.button>
          <motion.button
            onClick={() => navigate("/games")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            🎮 Play Games
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
