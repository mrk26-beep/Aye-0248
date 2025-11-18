import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const floatingLilies = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 10,
    x: Math.random() * 100,
    size: 30 + Math.random() * 40,
  }));

  const sparkles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    delay: Math.random() * 3,
    duration: 2 + Math.random() * 3,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-pink-100 to-rose-100">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url(/lily-background-pattern.png)",
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      <motion.div
        className="absolute w-96 h-96 bg-pink-300/30 rounded-full blur-3xl"
        animate={{
          x: mousePosition.x - 192,
          y: mousePosition.y - 192,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200,
        }}
        style={{ pointerEvents: "none" }}
      />

      {floatingLilies.map((lily) => (
        <motion.img
          key={lily.id}
          src="/lily-icon-small.png"
          alt="lily"
          className="absolute"
          style={{
            left: `${lily.x}%`,
            width: `${lily.size}px`,
            height: `${lily.size}px`,
          }}
          animate={{
            y: ["100vh", `-${lily.size}px`],
            rotate: [0, 360],
            x: [0, Math.sin(lily.id) * 50, 0],
          }}
          transition={{
            duration: lily.duration,
            delay: lily.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: sparkle.duration,
            delay: sparkle.delay,
            repeat: Infinity,
          }}
        >
          <Sparkles className="text-pink-400" size={16} />
        </motion.div>
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1.5, delay: 0.5 }}
        >
          <img
            src="/pink-lily-main.png"
            alt="Pink Lily"
            className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 space-y-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-pink-600 drop-shadow-lg flex items-center justify-center gap-3">
            For Aye
            <Heart className="fill-pink-500 text-pink-500 animate-pulse" size={48} />
          </h1>
          <p className="text-2xl md:text-3xl text-pink-700 font-medium">
            Darren Mae from Surigao del Sur
          </p>
          <p className="text-lg md:text-xl text-pink-600 max-w-2xl mx-auto">
            The cutest girl in all of Mindanao, Philippines 💕
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(236, 72, 153, 0.6)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/about")}
          className="mt-12 px-12 py-6 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-2xl font-bold rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 flex items-center gap-3"
        >
          <Sparkles className="animate-spin" />
          Enter the Magic
          <Sparkles className="animate-spin" />
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-8 text-pink-500 text-sm"
        >
          Made with 💕 especially for you
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-4 left-0 right-0 flex justify-center gap-8 text-pink-400 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <motion.div
          whileHover={{ scale: 1.2, color: "#ec4899" }}
          className="cursor-pointer"
          onClick={() => navigate("/about")}
        >
          About Aye
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.2, color: "#ec4899" }}
          className="cursor-pointer"
          onClick={() => navigate("/music")}
        >
          Music
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.2, color: "#ec4899" }}
          className="cursor-pointer"
          onClick={() => navigate("/surprises")}
        >
          Surprises
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.2, color: "#ec4899" }}
          className="cursor-pointer"
          onClick={() => navigate("/games")}
        >
          Games
        </motion.div>
      </motion.div>
    </div>
  );
}
