import { motion } from "framer-motion";
import { Flower2, Trophy, Sparkles, Heart, MapPin, Mountain, Waves, Ship, Bus } from "lucide-react";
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {[
                {
                  id: "maze-adventure",
                  title: "🗺️ Journey to Love",
                  desc: "Travel from Surigao to Lipa!",
                  color: "from-pink-400 to-rose-400",
                },
                {
                  id: "flower-click",
                  title: "🌸 Click the Flower",
                  desc: "Click as many lilies as you can!",
                  color: "from-rose-400 to-pink-400",
                },
                {
                  id: "memory",
                  title: "🧠 Lily Memory",
                  desc: "Match the lily pairs!",
                  color: "from-pink-400 to-pink-500",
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
        ) : activeGame === "maze-adventure" ? (
          <MazeAdventureGame />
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

type CellType = 'path' | 'wall' | 'water' | 'mountain' | 'city' | 'transport' | 'lily' | 'start' | 'finish';

interface Cell {
  type: CellType;
  label?: string;
}

function MazeAdventureGame() {
  const GRID_SIZE = 20;
  const [playerPos, setPlayerPos] = useState({ x: 1, y: 18 });
  const [collectedLilies, setCollectedLilies] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [moves, setMoves] = useState(0);
  const [hasTransport, setHasTransport] = useState(false);
  const [message, setMessage] = useState("Use WASD or Arrow Keys to move. Collect lilies to overcome obstacles!");

  const createMaze = (): Cell[][] => {
    const maze: Cell[][] = Array(GRID_SIZE).fill(null).map(() =>
      Array(GRID_SIZE).fill(null).map(() => ({ type: 'path' as CellType }))
    );

    maze[18][1] = { type: 'start', label: '🏠 Surigao del Sur' };
    maze[1][18] = { type: 'finish', label: '💕 Lipa, Batangas' };

    for (let i = 3; i < 18; i++) {
      maze[i][5] = { type: 'wall' };
      maze[i][10] = { type: 'wall' };
      maze[i][15] = { type: 'wall' };
    }
    maze[8][5] = { type: 'path' };
    maze[12][10] = { type: 'path' };
    maze[6][15] = { type: 'path' };

    for (let j = 5; j < 15; j++) {
      maze[5][j] = { type: 'water', label: '🌊 Sea' };
      maze[10][j] = { type: 'mountain', label: '⛰️ Mountains' };
    }
    maze[5][8] = { type: 'transport', label: '⛴️ Ferry' };
    maze[10][12] = { type: 'transport', label: '🚌 Bus' };

    maze[15][3] = { type: 'city', label: '🏙️ Manila' };
    maze[7][7] = { type: 'city', label: '🌴 Cebu' };
    maze[12][16] = { type: 'city', label: '🌆 Batangas' };
    maze[3][12] = { type: 'city', label: '🏞️ Baguio' };

    const lilyPositions = [
      [16, 8], [14, 2], [11, 7], [8, 13], [6, 4],
      [4, 9], [9, 18], [13, 14], [7, 16], [2, 6],
      [17, 12], [5, 17], [3, 3]
    ];
    lilyPositions.forEach(([x, y]) => {
      if (maze[x][y].type === 'path') {
        maze[x][y] = { type: 'lily', label: '🌸' };
      }
    });

    return maze;
  };

  const [maze] = useState(createMaze());

  const canMove = (x: number, y: number): boolean => {
    if (x < 0 || x >= GRID_SIZE || y < 0 || y >= GRID_SIZE) return false;
    const cell = maze[y][x];
    
    if (cell.type === 'wall') return false;
    if (cell.type === 'water' && collectedLilies < 3) {
      setMessage("❌ Need 3 lilies to cross the sea! Current: " + collectedLilies);
      return false;
    }
    if (cell.type === 'mountain' && collectedLilies < 5) {
      setMessage("❌ Need 5 lilies to cross the mountains! Current: " + collectedLilies);
      return false;
    }
    return true;
  };

  const movePlayer = (dx: number, dy: number) => {
    const newX = playerPos.x + dx;
    const newY = playerPos.y + dy;

    if (canMove(newX, newY)) {
      setPlayerPos({ x: newX, y: newY });
      setMoves(moves + 1);

      const cell = maze[newY][newX];
      if (cell.type === 'lily') {
        setCollectedLilies(prev => prev + 1);
        setMessage("✨ Collected a lily! Total: " + (collectedLilies + 1));
        maze[newY][newX] = { type: 'path' };
      } else if (cell.type === 'transport') {
        setHasTransport(true);
        setMessage("🚗 Got transport! Moving is easier now!");
      } else if (cell.type === 'city') {
        setMessage("🏙️ Welcome to " + (cell.label || "a city") + "!");
      } else if (cell.type === 'finish') {
        setGameWon(true);
        setMessage("💕 You made it to Lipa! True love awaits! 💕");
      } else if (cell.type === 'water') {
        setMessage("🌊 Sailing across the sea...");
      } else if (cell.type === 'mountain') {
        setMessage("⛰️ Climbing through the mountains...");
      } else {
        setMessage("Keep going! Collect lilies to overcome obstacles!");
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameWon) return;
      
      switch (e.key.toLowerCase()) {
        case 'arrowup':
        case 'w':
          e.preventDefault();
          movePlayer(0, -1);
          break;
        case 'arrowdown':
        case 's':
          e.preventDefault();
          movePlayer(0, 1);
          break;
        case 'arrowleft':
        case 'a':
          e.preventDefault();
          movePlayer(-1, 0);
          break;
        case 'arrowright':
        case 'd':
          e.preventDefault();
          movePlayer(1, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playerPos, collectedLilies, gameWon]);

  const resetGame = () => {
    setPlayerPos({ x: 1, y: 18 });
    setCollectedLilies(0);
    setGameWon(false);
    setMoves(0);
    setHasTransport(false);
    setMessage("Use WASD or Arrow Keys to move. Collect lilies to overcome obstacles!");
  };

  const getCellStyle = (cell: Cell) => {
    switch (cell.type) {
      case 'wall':
        return 'bg-gray-600';
      case 'water':
        return 'bg-blue-300';
      case 'mountain':
        return 'bg-amber-700';
      case 'city':
        return 'bg-purple-300';
      case 'transport':
        return 'bg-yellow-300';
      case 'lily':
        return 'bg-pink-200';
      case 'start':
        return 'bg-green-400';
      case 'finish':
        return 'bg-gradient-to-br from-pink-400 via-rose-400 to-red-400 animate-pulse';
      default:
        return 'bg-white';
    }
  };

  const getCellIcon = (cell: Cell) => {
    switch (cell.type) {
      case 'water':
        return <Waves className="w-3 h-3 text-blue-600" />;
      case 'mountain':
        return <Mountain className="w-3 h-3 text-amber-900" />;
      case 'city':
        return <MapPin className="w-3 h-3 text-purple-600" />;
      case 'transport':
        return hasTransport ? <Bus className="w-3 h-3 text-yellow-700" /> : <Ship className="w-3 h-3 text-yellow-700" />;
      case 'lily':
        return <Flower2 className="w-3 h-3 text-pink-500" />;
      case 'start':
        return '🏠';
      case 'finish':
        return '💕';
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-pink-600 text-center mb-4">
        🗺️ Journey to Love: Surigao to Lipa
      </h2>
      <p className="text-center text-pink-700 text-lg mb-6">
        Help the girl reach her love in Lipa, Batangas! 💕
      </p>

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border-2 border-pink-300 mb-6">
        <div className="grid grid-cols-3 gap-4 text-center mb-4">
          <div>
            <div className="text-2xl font-bold text-pink-700">{collectedLilies}</div>
            <div className="text-sm text-pink-600">🌸 Lilies</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-pink-700">{moves}</div>
            <div className="text-sm text-pink-600">👣 Moves</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-pink-700">{hasTransport ? '✅' : '❌'}</div>
            <div className="text-sm text-pink-600">🚗 Transport</div>
          </div>
        </div>
        <div className="text-center text-pink-700 font-medium bg-pink-50 rounded-xl p-3">
          {message}
        </div>
      </div>

      {gameWon && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-3xl p-8 mb-6 text-center shadow-2xl"
        >
          <h3 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Heart className="animate-pulse" size={40} />
            You Made It! 
            <Heart className="animate-pulse" size={40} />
          </h3>
          <p className="text-2xl mb-4">
            Love conquers all distances! 💕
          </p>
          <p className="text-xl mb-6">
            Completed in {moves} moves with {collectedLilies} lilies! 🌸
          </p>
          <motion.button
            onClick={resetGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-pink-600 font-bold rounded-full shadow-lg"
          >
            Play Again!
          </motion.button>
        </motion.div>
      )}

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border-2 border-pink-300">
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}>
          {maze.map((row, y) =>
            row.map((cell, x) => (
              <div
                key={`${x}-${y}`}
                className={`aspect-square rounded-sm flex items-center justify-center text-xs relative transition-all ${getCellStyle(cell)} ${
                  playerPos.x === x && playerPos.y === y ? 'ring-4 ring-pink-500 z-10' : ''
                }`}
              >
                {playerPos.x === x && playerPos.y === y ? (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="text-lg"
                  >
                    👧
                  </motion.div>
                ) : (
                  getCellIcon(cell)
                )}
              </div>
            ))
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-white border border-pink-300 rounded"></div>
            <span className="text-pink-700">Path</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-600 rounded"></div>
            <span className="text-pink-700">Wall</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-300 rounded"></div>
            <span className="text-pink-700">🌊 Water (3 lilies)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-700 rounded"></div>
            <span className="text-pink-700">⛰️ Mountain (5 lilies)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-300 rounded"></div>
            <span className="text-pink-700">🏙️ City</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-300 rounded"></div>
            <span className="text-pink-700">🚌 Transport</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-pink-200 rounded"></div>
            <span className="text-pink-700">🌸 Lily</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-br from-pink-400 to-red-400 rounded"></div>
            <span className="text-pink-700">💕 Finish</span>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center">
        <motion.button
          onClick={resetGame}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold rounded-full shadow-lg"
        >
          Restart Journey
        </motion.button>
      </div>
    </motion.div>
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
