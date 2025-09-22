import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faMusic } from '@fortawesome/free-solid-svg-icons';
import AuthModal from './AuthModal';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    // Refresh page to show dashboard
    window.location.reload();
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/90 backdrop-blur-md border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
              <FontAwesomeIcon icon={faMusic} className="text-white text-lg" />
            </div>
            <span className="text-2xl font-bold gradient-text">Melodia</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground/80 hover:text-primary transition-colors">
              Início
            </a>
            <a href="#features" className="text-foreground/80 hover:text-primary transition-colors">
              Funcionalidades
            </a>
            <a href="#testimonials" className="text-foreground/80 hover:text-primary transition-colors">
              Depoimentos
            </a>
            <a href="#contact" className="text-foreground/80 hover:text-primary transition-colors">
              Contato
            </a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAuthModal(true)}
              className="btn-hero"
            >
              Ouvir Agora
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} className="text-xl" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pb-4 border-t border-white/10"
          >
            <div className="flex flex-col space-y-4 pt-4">
              <a href="#home" className="text-foreground/80 hover:text-primary transition-colors">
                Início
              </a>
              <a href="#features" className="text-foreground/80 hover:text-primary transition-colors">
                Funcionalidades
              </a>
              <a href="#testimonials" className="text-foreground/80 hover:text-primary transition-colors">
                Depoimentos
              </a>
              <a href="#contact" className="text-foreground/80 hover:text-primary transition-colors">
                Contato
              </a>
              <button 
                onClick={() => setShowAuthModal(true)}
                className="btn-hero w-full"
              >
                Ouvir Agora
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </motion.header>
  );
};

export default Header;