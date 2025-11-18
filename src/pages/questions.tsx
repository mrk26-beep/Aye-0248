import { motion } from "framer-motion";
import { Heart, Sparkles, Flower2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Questions() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showParticles, setShowParticles] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What makes you smile the most?",
      placeholder: "Tell me what brings joy to your heart...",
    },
    {
      id: 2,
      question: "What's your biggest dream?",
      placeholder: "Share your beautiful dreams with me...",
    },
    {
      id: 3,
      question: "What are you most proud of about yourself?",
      placeholder: "You have so many amazing qualities...",
    },
    {
      id: 4,
      question: "What's your favorite memory?",
      placeholder: "Take me to that special moment...",
    },
    {
      id: 5,
      question: "What do you love most about Surigao del Sur?",
      placeholder: "Tell me about your beautiful home...",
    },
    {
      id: 6,
      question: "If you could travel anywhere, where would you go?",
      placeholder: "Let your imagination soar...",
    },
    {
      id: 7,
      question: "What's something you've always wanted to try?",
      placeholder: "Share your wishes and desires...",
    },
    {
      id: 8,
      question: "What makes you feel most loved?",
      placeholder: "Tell me what touches your heart...",
    },
  ];

  const handleAnswerChange = (questionId: number, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
    if (value.length > 0) {
      setShowParticles(true);
      setTimeout(() => setShowParticles(false), 1000);
    }
  };

  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url(/lily-background-pattern.png)",
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      {showParticles &&
        particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute pointer-events-none"
            initial={{ x: `${particle.x}%`, y: `${particle.y}%`, scale: 0, opacity: 1 }}
            animate={{
              y: `${particle.y - 20}%`,
              scale: [0, 1, 0],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            {particle.id % 2 === 0 ? (
              <Heart className="text-pink-400 fill-pink-400" size={24} />
            ) : (
              <Flower2 className="text-pink-500" size={24} />
            )}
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
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-pink-600 mb-4 flex items-center justify-center gap-4">
            <Sparkles className="text-pink-500 animate-pulse" size={48} />
            Questions for Aye
            <Heart className="fill-pink-500 text-pink-500 animate-pulse" size={48} />
          </h1>
          <p className="text-2xl text-pink-700 font-medium">
            Share your thoughts and watch the magic happen ✨
          </p>
        </motion.div>

        <div className="mb-8">
          <div className="flex gap-2 justify-center flex-wrap">
            {questions.map((q, index) => (
              <motion.button
                key={q.id}
                onClick={() => setCurrentQuestion(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-10 h-10 rounded-full font-bold transition-all ${
                  currentQuestion === index
                    ? "bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg"
                    : answers[q.id]
                    ? "bg-gradient-to-r from-pink-300 to-rose-300 text-white"
                    : "bg-white text-pink-400 border-2 border-pink-300"
                }`}
              >
                {index + 1}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.4 }}
          className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-pink-300"
        >
          <div className="flex items-start gap-4 mb-6">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Flower2 className="text-pink-500 flex-shrink-0" size={32} />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold text-pink-700">
              {questions[currentQuestion].question}
            </h2>
          </div>

          <textarea
            value={answers[questions[currentQuestion].id] || ""}
            onChange={(e) =>
              handleAnswerChange(questions[currentQuestion].id, e.target.value)
            }
            placeholder={questions[currentQuestion].placeholder}
            className="w-full h-48 p-6 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-200 outline-none text-lg text-pink-700 placeholder-pink-300 bg-pink-50/50 resize-none transition-all"
          />

          {answers[questions[currentQuestion].id] && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-6 bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl border-2 border-pink-300"
            >
              <p className="text-pink-700 font-medium text-center text-lg flex items-center justify-center gap-2">
                <Heart className="fill-pink-500 text-pink-500" size={20} />
                Your thoughts are beautiful, just like you!
                <Heart className="fill-pink-500 text-pink-500" size={20} />
              </p>
            </motion.div>
          )}

          <div className="flex justify-between mt-8">
            <motion.button
              onClick={() =>
                setCurrentQuestion(Math.max(0, currentQuestion - 1))
              }
              disabled={currentQuestion === 0}
              whileHover={{ scale: currentQuestion === 0 ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
                currentQuestion === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-pink-300 to-rose-300 text-white shadow-lg hover:shadow-pink-500/50"
              }`}
            >
              ← Previous
            </motion.button>

            <motion.button
              onClick={() =>
                setCurrentQuestion(
                  Math.min(questions.length - 1, currentQuestion + 1)
                )
              }
              disabled={currentQuestion === questions.length - 1}
              whileHover={{
                scale: currentQuestion === questions.length - 1 ? 1 : 1.05,
              }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
                currentQuestion === questions.length - 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg hover:shadow-pink-500/50"
              }`}
            >
              Next →
            </motion.button>
          </div>
        </motion.div>

        {Object.keys(answers).length === questions.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-r from-pink-400 to-rose-400 rounded-3xl p-12 shadow-2xl text-white">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="mx-auto mb-6" size={64} />
              </motion.div>
              <h3 className="text-4xl font-bold mb-4">
                You've answered all the questions! 🎉
              </h3>
              <p className="text-2xl mb-8">
                Thank you for sharing your beautiful thoughts with me, Aye! 💕
              </p>
              <motion.button
                onClick={() => navigate("/letter")}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="px-12 py-6 bg-white text-pink-600 text-xl font-bold rounded-full shadow-2xl hover:shadow-white/50 transition-all"
              >
                💌 Read Your Special Letter
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
