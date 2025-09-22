import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faInstagram, 
  faTwitter, 
  faFacebook, 
  faYoutube,
  faSpotify,
  faApple,
  faGooglePlay
} from '@fortawesome/free-brands-svg-icons';
import { faHeart, faMusic } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: faInstagram, href: '#', label: 'Instagram' },
    { icon: faTwitter, href: '#', label: 'Twitter' },
    { icon: faFacebook, href: '#', label: 'Facebook' },
    { icon: faYoutube, href: '#', label: 'YouTube' },
    { icon: faSpotify, href: '#', label: 'Spotify' }
  ];

  const quickLinks = [
    { name: 'Sobre', href: '#' },
    { name: 'Funcionalidades', href: '#features' },
    { name: 'Preços', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Suporte', href: '#' }
  ];

  const legalLinks = [
    { name: 'Política de Privacidade', href: '#' },
    { name: 'Termos de Uso', href: '#' },
    { name: 'Política de Cookies', href: '#' },
    { name: 'LGPD', href: '#' }
  ];

  const downloadLinks = [
    { icon: faApple, name: 'App Store', href: '#' },
    { icon: faGooglePlay, name: 'Google Play', href: '#' }
  ];

  return (
    <footer className="relative py-16 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <FontAwesomeIcon icon={faMusic} className="text-white text-xl" />
              </div>
              <span className="text-2xl font-bold gradient-text">Melodia</span>
            </div>
            
            <p className="text-foreground/70 leading-relaxed">
              Transformando a forma como você vive a música. 
              Descubra, compartilhe e celebre a trilha sonora da sua vida.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-foreground/70 hover:text-primary transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-foreground">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-foreground">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Download Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-foreground">Baixe o App</h3>
            <div className="space-y-3">
              {downloadLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  className="flex items-center space-x-3 glass-card p-3 hover:bg-white/10 transition-all group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FontAwesomeIcon 
                    icon={link.icon} 
                    className="text-2xl text-foreground/70 group-hover:text-primary transition-colors"
                  />
                  <span className="text-foreground/70 group-hover:text-primary transition-colors">
                    {link.name}
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
              <p className="text-sm text-foreground/80 text-center">
                🎵 Mais de <span className="font-semibold text-primary">50 milhões</span> de downloads
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-foreground/60 text-center md:text-left">
              © {currentYear} Melodia. Todos os direitos reservados.
            </p>
            
            <div className="flex items-center space-x-2 text-foreground/60">
              <span>Feito com</span>
              <FontAwesomeIcon icon={faHeart} className="text-red-500 animate-pulse" />
              <span>para amantes da música</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
    </footer>
  );
};

export default Footer;