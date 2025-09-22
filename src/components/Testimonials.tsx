import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faQuoteLeft } from '@fortawesome/free-solid-svg-icons';
import testimonial1 from '@/assets/testimonial-1.jpg';
import testimonial2 from '@/assets/testimonial-2.jpg';
import testimonial3 from '@/assets/testimonial-3.jpg';

const testimonials = [
  {
    name: 'Rei Naoi',
    role: 'Produtora Musical',
    image: testimonial1,
    rating: 5,
    text: 'O Melodia transformou completamente minha experiência musical. A qualidade do áudio é incomparável e as sugestões são sempre certeiras!'
  },
  {
    name: 'Rogério Rodriguez',
    role: 'DJ Profissional',
    image: testimonial2,
    rating: 5,
    text: 'Como DJ, preciso de ferramentas precisas. O Melodia oferece tudo que preciso: transições perfeitas, BPM automático e biblioteca gigantesca.'
  },
  {
    name: 'Deodóro Fonseca',
    role: 'Influencer Musical',
    image: testimonial3,
    rating: 5,
    text: 'Descobri tantos artistas incríveis através do Melodia! A IA realmente entende meu gosto musical e sempre me surpreende positivamente.'
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            O que nossos <span className="gradient-text">usuários dizem</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Milhões de usuários já descobriram uma nova forma de viver a música
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-card relative group"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <FontAwesomeIcon icon={faQuoteLeft} className="text-white text-sm" />
              </div>

              {/* Rating Stars */}
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index * 0.2) + (i * 0.1) }}
                  >
                    <FontAwesomeIcon 
                      icon={faStar} 
                      className="text-yellow-400 text-lg mx-1"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-foreground/80 text-center mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </blockquote>

              {/* User Info */}
              <div className="flex items-center justify-center space-x-4">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                >
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/50"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform"></div>
                </motion.div>
                
                <div className="text-center">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-foreground/60">{testimonial.role}</div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">4.9★</div>
              <div className="text-sm text-foreground/60">App Store</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">4.8★</div>
              <div className="text-sm text-foreground/60">Google Play</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">50M+</div>
              <div className="text-sm text-foreground/60">Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">99%</div>
              <div className="text-sm text-foreground/60">Satisfação</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;