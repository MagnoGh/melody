import { motion } from 'framer-motion';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faVolumeUp, 
  faList, 
  faSearchPlus, 
  faMobileAlt,
  faHeart,
  faCloudDownloadAlt
} from '@fortawesome/free-solid-svg-icons';
import AuthModal from './AuthModal';

const benefits = [
  {
    icon: faVolumeUp,
    title: 'Qualidade de Som Superior',
    description: 'Experimente sua música com qualidade Hi-Fi e tecnologia de áudio avançada.',
    color: 'from-primary to-primary-glow'
  },
  {
    icon: faList,
    title: 'Playlists Personalizadas',
    description: 'Crie e organize suas playlists de forma intuitiva e compartilhe com amigos.',
    color: 'from-secondary to-accent'
  },
  {
    icon: faSearchPlus,
    title: 'Descoberta de Novos Artistas',
    description: 'Algoritmo inteligente que sugere artistas e músicas baseados no seu gosto.',
    color: 'from-accent to-secondary'
  },
  {
    icon: faMobileAlt,
    title: 'Interface Intuitiva',
    description: 'Design moderno e fácil de usar, criado pensando na melhor experiência.',
    color: 'from-primary to-secondary'
  },
  {
    icon: faHeart,
    title: 'Seus Favoritos',
    description: 'Salve suas músicas favoritas e acesse-as offline a qualquer momento.',
    color: 'from-secondary to-primary'
  },
  {
    icon: faCloudDownloadAlt,
    title: 'Streaming Inteligente',
    description: 'Baixe músicas para ouvir offline e economize dados móveis.',
    color: 'from-accent to-primary'
  }
];

const Benefits = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    window.location.reload();
  };

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Por que escolher o <span className="gradient-text">Melodia?</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Descubra os benefícios que fazem do Melodia a melhor escolha para sua experiência musical
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card group cursor-pointer h-full"
            >
              <div className="relative">
                {/* Icon Container */}
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${benefit.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  whileHover={{ rotate: 5 }}
                >
                  <FontAwesomeIcon 
                    icon={benefit.icon} 
                    className="text-white text-2xl"
                  />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                
                <p className="text-foreground/70 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Hover Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity -z-10`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAuthModal(true)}
            className="btn-hero text-lg"
          >
            Comece sua jornada musical
          </motion.button>
        </motion.div>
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

export default Benefits;