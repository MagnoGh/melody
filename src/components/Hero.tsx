import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faDownload, faStar } from '@fortawesome/free-solid-svg-icons';
import heroImage from '@/assets/melodia-hero.jpg';
import AuthModal from './AuthModal';

const Hero = () => {
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    navigate('/dashboard');
  };

  const handleOuvirAgora = () => {
    setShowAuthModal(true);
  };
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20"></div>
      
      {/* Floating Music Notes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/20 text-4xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ♪
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-2 text-primary font-semibold"
              >
                <FontAwesomeIcon icon={faStar} />
                <span>App #1 de Música</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl lg:text-7xl font-bold leading-tight"
              >
                <span className="gradient-text">Melodia:</span><br />
                Sua Música,<br />
                <span className="text-accent">Sua Forma</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-foreground/80 max-w-md leading-relaxed"
              >
                Descubra uma nova forma de viver a música. Qualidade superior, 
                playlists personalizadas e artistas incríveis esperando por você.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOuvirAgora}
                className="btn-hero flex items-center justify-center space-x-2"
              >
                <FontAwesomeIcon icon={faPlay} />
                <span>Ouvir Agora</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card flex items-center justify-center space-x-2 py-4 px-8 text-foreground hover:bg-white/10 transition-all"
              >
                <FontAwesomeIcon icon={faDownload} />
                <span>Baixar App</span>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-8 pt-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">50M+</div>
                <div className="text-sm text-foreground/60">Usuários</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">100M+</div>
                <div className="text-sm text-foreground/60">Músicas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">4.9★</div>
                <div className="text-sm text-foreground/60">Avaliação</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 float">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-3xl overflow-hidden shadow-2xl"
              >
                <img 
                  src={heroImage} 
                  alt="Melodia App Interface" 
                  className="w-full h-auto"
                />
              </motion.div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/30 to-secondary/30 blur-3xl -z-10 scale-110"></div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full glass-card flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <FontAwesomeIcon icon={faPlay} className="text-primary text-2xl" />
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-4 glass-card px-4 py-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
            >
              <div className="text-sm font-semibold">🎵 Tocando agora</div>
              <div className="text-xs text-foreground/60">Sua música favorita</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </section>
  );
};

export default Hero;