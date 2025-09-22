import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMusic, 
  faPlay, 
  faHeart, 
  faPlus,
  faSearch,
  faHeadphones,
  faRandom,
  faRepeat,
  faVolumeUp,
  faStepBackward,
  faStepForward,
  faPause,
  faVolumeDown,
  faVolumeMute,
  faExpand,
  faCompress,
  faArrowLeft
} from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(65);
  const [isMuted, setIsMuted] = useState(false);
  const [showPlayerExpanded, setShowPlayerExpanded] = useState(false);
  const [currentSong] = useState({
    title: "Bem-vindo ao Melodia",
    artist: "Sua jornada musical começa aqui",
    album: "Primeiros Passos",
    duration: "3:45",
    currentTime: "1:32"
  });

  const recentSongs = [
    { title: "Música Favorita 1", artist: "Artista Incrível", duration: "4:12" },
    { title: "Hit do Momento", artist: "Artista Popular", duration: "3:28" },
    { title: "Descoberta Musical", artist: "Novo Artista", duration: "5:01" },
    { title: "Clássico Atemporal", artist: "Lenda da Música", duration: "3:55" },
    { title: "Nova Descoberta", artist: "Artista Emergente", duration: "2:48" },
    { title: "Som Relaxante", artist: "Chill Vibes", duration: "6:15" }
  ];

  const playlists = [
    { name: "Meus Favoritos", songs: 25, image: "🎵" },
    { name: "Para Relaxar", songs: 18, image: "🌙" },
    { name: "Workout", songs: 32, image: "💪" },
    { name: "Descobertas", songs: 12, image: "🔥" },
    { name: "Clássicos", songs: 45, image: "🎼" },
    { name: "Festa", songs: 28, image: "🎉" }
  ];

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      setVolume(65);
    } else {
      setIsMuted(true);
      setVolume(0);
    }
  };

  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return faVolumeMute;
    if (volume < 30) return faVolumeDown;
    return faVolumeUp;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Simple Top Bar */}
      <div className="bg-background/80 backdrop-blur-md border-b border-white/10 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/')}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-foreground/70 hover:text-foreground transition-all"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <FontAwesomeIcon icon={faMusic} className="text-white text-lg" />
              </div>
              <span className="text-2xl font-bold gradient-text">Melodia</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-foreground/70 hover:text-foreground transition-all">
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 pb-32">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card"
            >
              <h1 className="text-3xl font-bold mb-2">Olá! 👋</h1>
              <p className="text-foreground/70 mb-6">Bem-vindo ao seu mundo musical personalizado</p>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl p-4 text-center">
                  <FontAwesomeIcon icon={faHeadphones} className="text-2xl text-primary mb-2" />
                  <div className="text-2xl font-bold">0h</div>
                  <div className="text-sm text-foreground/60">Tempo de escuta</div>
                </div>
                <div className="bg-gradient-to-r from-secondary/20 to-accent/20 rounded-xl p-4 text-center">
                  <FontAwesomeIcon icon={faHeart} className="text-2xl text-secondary mb-2" />
                  <div className="text-2xl font-bold">0</div>
                  <div className="text-sm text-foreground/60">Favoritas</div>
                </div>
                <div className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-xl p-4 text-center">
                  <FontAwesomeIcon icon={faMusic} className="text-2xl text-accent mb-2" />
                  <div className="text-2xl font-bold">{playlists.length}</div>
                  <div className="text-sm text-foreground/60">Playlists</div>
                </div>
              </div>
            </motion.div>

            {/* Music Discovery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Descobrir Música</h2>
                <button className="text-primary hover:text-primary-glow transition-colors">
                  Ver todas
                </button>
              </div>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {recentSongs.map((song, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    className="flex items-center space-x-4 p-3 rounded-xl hover:bg-white/5 transition-all group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                      <FontAwesomeIcon icon={faMusic} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold truncate">{song.title}</div>
                      <div className="text-sm text-foreground/60 truncate">{song.artist}</div>
                    </div>
                    <div className="text-sm text-foreground/50">{song.duration}</div>
                    <button className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <FontAwesomeIcon icon={faPlay} className="text-primary text-sm" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card"
            >
              <h3 className="text-lg font-semibold mb-4">Ações Rápidas</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                  <FontAwesomeIcon icon={faPlus} className="text-primary" />
                  <span>Criar Playlist</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                  <FontAwesomeIcon icon={faSearch} className="text-secondary" />
                  <span>Descobrir Música</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                  <FontAwesomeIcon icon={faRandom} className="text-accent" />
                  <span>Mix Aleatório</span>
                </button>
              </div>
            </motion.div>

            {/* My Playlists */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card"
            >
              <h3 className="text-lg font-semibold mb-4">Minhas Playlists</h3>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {playlists.map((playlist, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center text-lg">
                      {playlist.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{playlist.name}</div>
                      <div className="text-sm text-foreground/60">{playlist.songs} músicas</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Music Player */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        {/* Expanded Player */}
        {showPlayerExpanded && (
          <div className="p-6 border-b border-border">
            <div className="container mx-auto max-w-md">
              <div className="text-center space-y-4">
                <div className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                  <FontAwesomeIcon icon={faMusic} className="text-white text-4xl" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{currentSong.title}</h3>
                  <p className="text-foreground/60">{currentSong.artist}</p>
                  <p className="text-sm text-foreground/50">{currentSong.album}</p>
                </div>
                
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="w-full h-2 bg-white/20 rounded-full">
                    <div className="w-2/5 h-2 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                  </div>
                  <div className="flex justify-between text-sm text-foreground/60">
                    <span>{currentSong.currentTime}</span>
                    <span>{currentSong.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Compact Player */}
        <div className="p-4">
          <div className="container mx-auto">
            <div className="flex items-center space-x-4">
              {/* Song Info */}
              <div className="flex items-center space-x-3 min-w-0 flex-1">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                  <FontAwesomeIcon icon={faMusic} className="text-white" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold truncate">{currentSong.title}</div>
                  <div className="text-sm text-foreground/60 truncate">{currentSong.artist}</div>
                </div>
                <button className="text-foreground/50 hover:text-primary transition-colors">
                  <FontAwesomeIcon icon={faHeart} />
                </button>
              </div>

              {/* Controls */}
              <div className="flex items-center space-x-4">
                <button className="text-foreground/50 hover:text-foreground transition-colors">
                  <FontAwesomeIcon icon={faRandom} />
                </button>
                <button className="text-foreground/50 hover:text-foreground transition-colors">
                  <FontAwesomeIcon icon={faStepBackward} />
                </button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white hover:scale-105 transition-transform"
                >
                  <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
                </button>
                <button className="text-foreground/50 hover:text-foreground transition-colors">
                  <FontAwesomeIcon icon={faStepForward} />
                </button>
                <button className="text-foreground/50 hover:text-foreground transition-colors">
                  <FontAwesomeIcon icon={faRepeat} />
                </button>
              </div>

              {/* Volume & Expand */}
              <div className="flex items-center space-x-4 min-w-0 flex-1 justify-end">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={toggleMute}
                    className="text-foreground/50 hover:text-foreground transition-colors"
                  >
                    <FontAwesomeIcon icon={getVolumeIcon()} />
                  </button>
                  <div className="w-24 h-1 bg-white/20 rounded-full relative cursor-pointer">
                    <div 
                      className="h-1 bg-gradient-to-r from-primary to-secondary rounded-full"
                      style={{ width: `${volume}%` }}
                    ></div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => handleVolumeChange(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                </div>
                <button 
                  onClick={() => setShowPlayerExpanded(!showPlayerExpanded)}
                  className="text-foreground/50 hover:text-foreground transition-colors"
                >
                  <FontAwesomeIcon icon={showPlayerExpanded ? faCompress : faExpand} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;