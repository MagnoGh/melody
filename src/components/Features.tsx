import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlay, 
  faRandom, 
  faUserFriends, 
  faChartLine,
  faMicrophone,
  faHeadphones
} from '@fortawesome/free-solid-svg-icons';

const features = [
  {
    icon: faPlay,
    title: 'Player Avançado',
    description: 'Controles intuitivos com equalização personalizada e efeitos sonoros premium.',
    items: ['Equalização 10 bandas', 'Efeitos 3D', 'Crossfade automático', 'Controle de velocidade']
  },
  {
    icon: faRandom,
    title: 'Mix Inteligente',
    description: 'IA que cria mixes perfeitos baseados no seu humor e atividade atual.',
    items: ['Mix por humor', 'Transições suaves', 'BPM automático', 'Sugestões contextuais']
  },
  {
    icon: faUserFriends,
    title: 'Social Music',
    description: 'Conecte-se com amigos, compartilhe descobertas e crie playlists colaborativas.',
    items: ['Playlists colaborativas', 'Feed de amigos', 'Comentários em músicas', 'Grupos musicais']
  },
  {
    icon: faChartLine,
    title: 'Estatísticas Musicais',
    description: 'Acompanhe seus hábitos musicais e descubra padrões interessantes.',
    items: ['Tempo de escuta', 'Artistas favoritos', 'Gêneros preferidos', 'Histórico mensal']
  },
  {
    icon: faMicrophone,
    title: 'Karaokê Premium',
    description: 'Cante junto com suas músicas favoritas com letras sincronizadas.',
    items: ['Letras em tempo real', 'Modo karaokê', 'Gravação de voz', 'Compartilhamento']
  },
  {
    icon: faHeadphones,
    title: 'Áudio Espacial',
    description: 'Tecnologia de áudio 360° para uma experiência imersiva única.',
    items: ['Som surround', 'Cancelamento de ruído', 'Perfis de headphone', 'Audio HDR']
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Funcionalidades <span className="gradient-text">Revolucionárias</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Explore todas as ferramentas que fazem do Melodia a plataforma musical mais avançada
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card group"
            >
              <div className="flex items-start space-x-6">
                {/* Icon */}
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                  whileHover={{ rotate: 10 }}
                >
                  <FontAwesomeIcon 
                    icon={feature.icon} 
                    className="text-white text-2xl"
                  />
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-foreground/70 mb-4 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Feature List */}
                  <ul className="space-y-2">
                    {feature.items.map((item, itemIndex) => (
                      <motion.li
                        key={itemIndex}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: (index * 0.1) + (itemIndex * 0.05) }}
                        className="flex items-center space-x-3 text-foreground/80"
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
                        <span className="text-sm">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Demo Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-card px-8 py-4 text-lg font-semibold hover:bg-white/10 transition-all"
          >
            🎮 Experimente uma Demo Interativa
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;