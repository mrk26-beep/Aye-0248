import { motion } from "framer-motion";
import { Play, Pause, Volume2, Heart, Flower2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

export default function Music() {
  const navigate = useNavigate();
  const [playingTrack, setPlayingTrack] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState<{ [key: number]: number }>({});
  const [duration, setDuration] = useState<{ [key: number]: number }>({});
  const audioRefs = useRef<{ [key: number]: HTMLAudioElement | null }>({});

  const tracks = [
    {
      id: 1,
      title: "Runaway",
      artist: "The Corrs",
      file: "/runaway.mp3",
      color: "from-pink-400 to-rose-400",
    },
    {
      id: 2,
      title: "Made in Japan",
      artist: "Special for Aye",
      file: "/madeinjapan.mp3",
      color: "from-rose-400 to-pink-500",
    },
  ];

  const togglePlay = (trackId: number) => {
    const audio = audioRefs.current[trackId];
    if (!audio) return;

    if (playingTrack === trackId) {
      audio.pause();
      setPlayingTrack(null);
    } else {
      Object.values(audioRefs.current).forEach((a) => a?.pause());
      audio.play();
      setPlayingTrack(trackId);
    }
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    tracks.forEach((track) => {
      const audio = audioRefs.current[track.id];
      if (audio) {
        audio.addEventListener("loadedmetadata", () => {
          setDuration((prev) => ({ ...prev, [track.id]: audio.duration }));
        });
        audio.addEventListener("timeupdate", () => {
          setCurrentTime((prev) => ({ ...prev, [track.id]: audio.currentTime }));
        });
        audio.addEventListener("ended", () => {
          setPlayingTrack(null);
        });
      }
    });
  }, []);

  const liliesFloating = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: Math.random() * 3,
    duration: 8 + Math.random() * 6,
    x: Math.random() * 100,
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

      {playingTrack !== null &&
        liliesFloating.map((lily) => (
          <motion.div
            key={lily.id}
            className="absolute"
            style={{ left: `${lily.x}%` }}
            initial={{ y: "100vh", rotate: 0, scale: 0 }}
            animate={{
              y: "-100px",
              rotate: 360,
              scale: [0, 1, 1, 0],
            }}
            transition={{
              duration: lily.duration,
              delay: lily.delay,
              repeat: Infinity,
            }}
          >
            <Flower2 className="text-pink-400" size={40} />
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

      <div className="relative z-10 container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-pink-600 mb-4 flex items-center justify-center gap-4">
            <Volume2 className="text-pink-500 animate-pulse" size={48} />
            Your Favorite Songs
            <Heart className="fill-pink-500 text-pink-500 animate-pulse" size={48} />
          </h1>
          <p className="text-2xl text-pink-700 font-medium">
            Music made just for you, Aye 🎵
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {tracks.map((track, index) => {
            const isPlaying = playingTrack === track.id;
            const progress =
              ((currentTime[track.id] || 0) / (duration[track.id] || 1)) * 100;

            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative group"
              >
                <audio
                  ref={(el) => {
                    audioRefs.current[track.id] = el;
                  }}
                  src={track.file}
                  preload="metadata"
                />

                <div
                  className={`absolute inset-0 bg-gradient-to-r ${track.color} rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}
                />

                <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-pink-200 hover:border-pink-400 transition-all">
                  <div className="flex items-center gap-6">
                    <motion.button
                      onClick={() => togglePlay(track.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br ${track.color} flex items-center justify-center shadow-lg hover:shadow-xl transition-all`}
                    >
                      {isPlaying ? (
                        <Pause className="text-white" size={32} />
                      ) : (
                        <Play className="text-white ml-1" size={32} />
                      )}
                    </motion.button>

                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-pink-700 mb-1">
                        {track.title}
                      </h3>
                      <p className="text-pink-600 text-lg mb-3">{track.artist}</p>

                      <div className="relative h-2 bg-pink-200 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${track.color} rounded-full`}
                          style={{ width: `${progress}%` }}
                          animate={
                            isPlaying
                              ? {
                                  opacity: [0.7, 1, 0.7],
                                }
                              : {}
                          }
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      </div>

                      <div className="flex justify-between text-sm text-pink-500 mt-2">
                        <span>{formatTime(currentTime[track.id] || 0)}</span>
                        <span>{formatTime(duration[track.id] || 0)}</span>
                      </div>
                    </div>

                    {isPlaying && (
                      <div className="hidden md:flex gap-1 items-end">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className={`w-2 bg-gradient-to-t ${track.color} rounded-full`}
                            animate={{
                              height: [20, 60, 20],
                            }}
                            transition={{
                              duration: 0.5 + i * 0.1,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {playingTrack !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-full px-8 py-4 shadow-2xl border-2 border-pink-300"
          >
            <motion.p
              className="text-pink-600 font-medium flex items-center gap-2"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="fill-pink-500 text-pink-500" size={20} />
              Now playing just for you, Aye!
              <Heart className="fill-pink-500 text-pink-500" size={20} />
            </motion.p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex justify-center gap-6 mt-16 flex-wrap"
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
            onClick={() => navigate("/letter")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-pink-500/50 transition-all"
          >
            💌 Read Letter
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
