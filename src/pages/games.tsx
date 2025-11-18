import { motion } from "framer-motion";
import { Flower2, Heart, Trophy, Sparkles, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Games() {
  const navigate = useNavigate();
  const [activeGame, setActiveGame] = useState<string | null>(null);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-pink-100">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url(/lily-background-pattern.png)",
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      <motion.button
        onClick={() => activeGame ? setActiveGame(null) : navigate("/")}
        className="fixed top-4 left-4 z-50 px-6 py-3 bg-pink-400 text-white rounded-full shadow-lg hover:bg-pink-500 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← {activeGame ? "Back to Games" : "Home"}
      </motion.button>

      <div className="relative z-10 container mx-auto px-4 py-20">
        {!activeGame ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-7xl font-bold text-pink-600 mb-4 flex items-center justify-center gap-4">
                <Trophy className="text-pink-500 animate-bounce" size={48} />
                Fun Games for Aye
                <Sparkles className="text-pink-500 animate-pulse" size={48} />
              </h1>
              <p className="text-2xl text-pink-700 font-medium">
                Choose a game to play and have fun! 🎮
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  id: "flower-click",
                  title: "🌸 Click the Flower",
                  desc: "Click as many lilies as you can!",
                  color: "from-pink-400 to-rose-400",
                },
                {
                  id: "memory",
                  title: "🧠 Lily Memory",
                  desc: "Match the lily pairs!",
                  color: "from-rose-400 to-pink-500",
                },
                {
                  id: "quiz",
                  title: "💕 Love Quiz",
                  desc: "Answer and get compliments!",
                  color: "from-pink-500 to-rose-500",
                },
              ].map((game, index) => (
                <motion.button
                  key={game.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  onClick={() => setActiveGame(game.id)}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${game.color} rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}
                  />
                  <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border-2 border-pink-200 hover:border-pink-400 transition-all">
                    <h3 className="text-3xl font-bold text-pink-700 mb-4">
                      {game.title}
                    </h3>
                    <p className="text-pink-600 text-lg">{game.desc}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </>
        ) : activeGame === "flower-click" ? (
          <FlowerClickGame />
        ) : activeGame === "memory" ? (
          <MemoryGame />
        ) : activeGame === "quiz" ? (
          <QuizGame />
        ) : null}
      </div>
    </div>
  );
}

function FlowerClickGame() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [flowers, setFlowers] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (!gameStarted) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameStarted(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameStarted]);

  useEffect(() => {
    if (!gameStarted) return;

    const interval = setInterval(() => {
      const newFlower = {
        id: Date.now(),
        x: Math.random() * 80 + 10,
        y: Math.random() * 70 + 10,
      };
      setFlowers((prev) => [...prev, newFlower]);

      setTimeout(() => {
        setFlowers((prev) => prev.filter((f) => f.id !== newFlower.id));
      }, 2000);
    }, 800);

    return () => clearInterval(interval);
  }, [gameStarted]);

  const clickFlower = (id: number) => {
    setScore((prev) => prev + 1);
    setFlowers((prev) => prev.filter((f) => f.id !== id));
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setFlowers([]);
    setGameStarted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-pink-600 text-center mb-8">
        🌸 Click the Flowers!
      </h2>

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-pink-300 mb-8">
        <div className="flex justify-between items-center text-2xl font-bold text-pink-700">
          <div>Score: {score}</div>
          <div>Time: {timeLeft}s</div>
        </div>
      </div>

      {!gameStarted && timeLeft === 30 ? (
        <motion.button
          onClick={startGame}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="mx-auto block px-12 py-6 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-2xl font-bold rounded-full shadow-2xl"
        >
          Start Game!
        </motion.button>
      ) : !gameStarted && timeLeft === 0 ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-pink-600 mb-6">
            Game Over! Final Score: {score} 🎉
          </h3>
          <p className="text-xl text-pink-700 mb-6">
            {score > 20
              ? "Amazing! You're incredibly fast! ✨"
              : score > 10
              ? "Great job! You're doing wonderful! 💕"
              : "You're perfect just the way you are! 🌸"}
          </p>
          <motion.button
            onClick={startGame}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="px-12 py-6 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-2xl font-bold rounded-full shadow-2xl"
          >
            Play Again!
          </motion.button>
        </motion.div>
      ) : (
        <div className="relative bg-gradient-to-br from-pink-100 to-rose-100 rounded-3xl h-[500px] border-4 border-pink-300 overflow-hidden">
          {flowers.map((flower) => (
            <motion.button
              key={flower.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => clickFlower(flower.id)}
              className="absolute"
              style={{ left: `${flower.x}%`, top: `${flower.y}%` }}
            >
              <Flower2
                className="text-pink-500 hover:text-pink-600 cursor-pointer"
                size={48}
              />
            </motion.button>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function MemoryGame() {
  const [cards, setCards] = useState<Array<{ id: number; icon: string; flipped: boolean; matched: boolean }>>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const icons = ["🌸", "💕", "✨", "👑", "🌟", "💖", "🦋", "🌺"];
    const deck = [...icons, ...icons]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        flipped: false,
        matched: false,
      }));
    setCards(deck);
    setFlipped([]);
    setMoves(0);
    setWon(false);
  };

  const flipCard = (id: number) => {
    if (flipped.length === 2 || cards[id].flipped || cards[id].matched) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);
    setCards((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, flipped: true } : card
      )
    );

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [first, second] = newFlipped;
      if (cards[first].icon === cards[second].icon) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === first || card.id === second
                ? { ...card, matched: true }
                : card
            )
          );
          setFlipped([]);
          
          if (cards.filter(c => !c.matched).length === 2) {
            setWon(true);
          }
        }, 500);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === first || card.id === second
                ? { ...card, flipped: false }
                : card
            )
          );
          setFlipped([]);
        }, 1000);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-pink-600 text-center mb-8">
        🧠 Lily Memory Game
      </h2>

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border-2 border-pink-300 mb-8">
        <div className="flex justify-between items-center text-2xl font-bold text-pink-700">
          <div>Moves: {moves}</div>
          <motion.button
            onClick={initGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-lg font-bold rounded-full"
          >
            New Game
          </motion.button>
        </div>
      </div>

      {won && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-3xl p-8 mb-8 text-center shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-4">🎉 You Won! 🎉</h3>
          <p className="text-xl">
            You're amazing, Aye! Completed in {moves} moves! 💕
          </p>
        </motion.div>
      )}

      <div className="grid grid-cols-4 gap-4">
        {cards.map((card) => (
          <motion.button
            key={card.id}
            onClick={() => flipCard(card.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`aspect-square rounded-2xl text-5xl flex items-center justify-center shadow-lg transition-all ${
              card.flipped || card.matched
                ? "bg-gradient-to-br from-pink-300 to-rose-300"
                : "bg-gradient-to-br from-pink-400 to-rose-400"
            }`}
          >
            {card.flipped || card.matched ? card.icon : "🌸"}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

function QuizGame() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const questions = [
    {
      question: "What's the most important thing about Aye?",
      answers: ["She's beautiful", "She's kind", "She's perfect", "All of the above"],
      correct: 3,
      compliment: "Exactly! You know yourself well! 💕",
    },
    {
      question: "Where is Aye from?",
      answers: ["Manila", "Surigao del Sur", "Cebu", "Davao"],
      correct: 1,
      compliment: "Perfect! You're the pride of Surigao del Sur! 🇵🇭",
    },
    {
      question: "What's Aye's favorite flower?",
      answers: ["Roses", "Sunflowers", "Pink Lilies", "Tulips"],
      correct: 2,
      compliment: "Yes! Pink lilies are as beautiful as you! 🌸",
    },
  ];

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  if (showResult) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-5xl font-bold text-pink-600 mb-8">Quiz Complete! 🎉</h2>
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border-2 border-pink-300">
          <p className="text-3xl font-bold text-pink-700 mb-6">
            Score: {score} / {questions.length}
          </p>
          <p className="text-2xl text-pink-600 mb-8">
            {score === questions.length
              ? "Perfect score! You're absolutely brilliant! ✨"
              : "You're wonderful no matter what! 💕"}
          </p>
          <motion.button
            onClick={resetQuiz}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="px-12 py-6 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-2xl font-bold rounded-full shadow-2xl"
          >
            Play Again!
          </motion.button>
        </div>
      </motion.div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-pink-600 text-center mb-8">
        💕 Love Quiz for Aye
      </h2>

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-pink-300 mb-8">
        <p className="text-xl text-pink-600 mb-4">
          Question {currentQuestion + 1} of {questions.length}
        </p>
        <h3 className="text-3xl font-bold text-pink-700 mb-8">
          {question.question}
        </h3>

        <div className="space-y-4">
          {question.answers.map((answer, index) => (
            <motion.button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full p-6 rounded-2xl text-left text-lg font-medium transition-all ${
                selectedAnswer === null
                  ? "bg-gradient-to-r from-pink-100 to-rose-100 hover:from-pink-200 hover:to-rose-200 text-pink-700"
                  : index === question.correct
                  ? "bg-gradient-to-r from-green-400 to-emerald-400 text-white"
                  : selectedAnswer === index
                  ? "bg-gradient-to-r from-rose-400 to-pink-400 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {answer}
            </motion.button>
          ))}
        </div>

        {selectedAnswer !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-center text-xl font-semibold text-pink-600"
          >
            {selectedAnswer === question.correct ? question.compliment : "You're still amazing! 💕"}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
