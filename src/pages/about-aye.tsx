import { motion } from "framer-motion";
import { Heart, Sparkles, Flower2, Star, Crown, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AboutAye() {
  const navigate = useNavigate();

  const affirmations = [
    {
      icon: Crown,
      title: "Absolutely Beautiful",
      message: "Inside and out, you shine brighter than any star. Your beauty is unmatched!",
      color: "from-pink-400 to-rose-400",
    },
    {
      icon: Heart,
      title: "Incredibly Kind",
      message: "Your kindness touches everyone around you. You make the world a better place!",
      color: "from-rose-400 to-pink-500",
    },
    {
      icon: Star,
      title: "So Smart & Talented",
      message: "Your intelligence and talents are amazing! You can do anything you set your mind to!",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Sparkles,
      title: "Simply Magical",
      message: "Everything about you is magical. You bring joy and wonder wherever you go!",
      color: "from-rose-500 to-pink-400",
    },
    {
      icon: Sun,
      title: "Brightest Light",
      message: "You light up every room you walk into. Your smile can brighten the darkest day!",
      color: "from-pink-400 to-rose-300",
    },
    {
      icon: Flower2,
      title: "Absolutely Perfect",
      message: "Just the way you are! Never change. You're perfect in every single way!",
      color: "from-rose-300 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-pink-100">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url(/lily-background-pattern.png)",
          backgroundRepeat: "repeat",
          backgroundSize: "150px",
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
            <Heart className="fill-pink-500 text-pink-500 animate-pulse" size={48} />
            All About Aye
            <Heart className="fill-pink-500 text-pink-500 animate-pulse" size={48} />
          </h1>
          <p className="text-2xl text-pink-700 font-medium">
            Darren Mae - The Cutest Girl from Surigao del Sur
          </p>
          <motion.div
            className="mt-6 text-lg text-pink-600"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨ Here's everything that makes you absolutely wonderful ✨
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {affirmations.map((affirmation, index) => {
            const Icon = affirmation.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  type: "spring",
                }}
                whileHover={{
                  scale: 1.08,
                  rotate: [0, -2, 2, 0],
                  transition: { duration: 0.3 },
                }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${affirmation.color} rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`} />
                <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-pink-200 hover:border-pink-400 transition-all">
                  <motion.div
                    className={`inline-flex p-4 rounded-full bg-gradient-to-br ${affirmation.color} mb-4`}
                    animate={{
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Icon className="text-white" size={32} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-pink-700 mb-3">
                    {affirmation.title}
                  </h3>
                  <p className="text-pink-600 text-lg leading-relaxed">
                    {affirmation.message}
                  </p>
                  <motion.div
                    className="absolute -top-2 -right-2"
                    animate={{
                      scale: [1, 1.3, 1],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                    }}
                  >
                    <Sparkles className="text-pink-400" size={24} />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mt-16"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl max-w-3xl mx-auto border-4 border-pink-300">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Flower2 className="text-pink-500 mx-auto mb-6" size={64} />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6">
              You Are Extraordinary! 🌸
            </h2>
            <p className="text-xl text-pink-700 leading-relaxed mb-4">
              Aye, you are truly one of a kind. From the beautiful province of Surigao del Sur
              in Mindanao, Philippines, you bring warmth and joy to everyone lucky enough to know you.
            </p>
            <p className="text-lg text-pink-600 leading-relaxed">
              Your favorite pink lilies couldn't be more perfect for you - beautiful, graceful,
              and absolutely stunning, just like you! 💕
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="flex justify-center gap-6 mt-12 flex-wrap"
        >
          <motion.button
            onClick={() => navigate("/music")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            🎵 Listen to Your Songs
          </motion.button>
          <motion.button
            onClick={() => navigate("/surprises")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            ✨ Discover Surprises
          </motion.button>
          <motion.button
            onClick={() => navigate("/games")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            🎮 Play Fun Games
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
