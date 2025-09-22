import { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faUser, 
  faPaperPlane,
  faCheckCircle 
} from '@fortawesome/free-solid-svg-icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Sucesso!",
      description: "Obrigado por se inscrever! Em breve você receberá novidades sobre o Melodia.",
    });
    
    setFormData({ name: '', email: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Fique por dentro das <span className="gradient-text">novidades</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
              Seja o primeiro a saber sobre novos recursos, artistas e playlists exclusivas
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card max-w-2xl mx-auto"
          >
            <div className="text-center mb-8">
              <motion.div
                className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <FontAwesomeIcon icon={faEnvelope} className="text-white text-2xl" />
              </motion.div>
              <h3 className="text-2xl font-semibold mb-2">Newsletter Musical</h3>
              <p className="text-foreground/70">
                Receba as melhores descobertas musicais direto no seu e-mail
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <FontAwesomeIcon 
                  icon={faUser} 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground/50"
                />
                <Input
                  type="text"
                  name="name"
                  placeholder="Seu nome completo"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="pl-12 h-14 bg-background/50 border-white/10 text-foreground placeholder:text-foreground/50 focus:border-primary"
                />
              </div>

              <div className="relative">
                <FontAwesomeIcon 
                  icon={faEnvelope} 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground/50"
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="pl-12 h-14 bg-background/50 border-white/10 text-foreground placeholder:text-foreground/50 focus:border-primary"
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 btn-hero text-lg font-semibold"
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      ⚡
                    </motion.div>
                  ) : (
                    <FontAwesomeIcon icon={faPaperPlane} className="mr-2" />
                  )}
                  {isSubmitting ? 'Inscrevendo...' : 'Quero receber novidades'}
                </Button>
              </motion.div>
            </form>

            {/* Trust Indicators */}
            <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-foreground/60">
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faCheckCircle} className="text-primary" />
                <span>Sem spam</span>
              </div>
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faCheckCircle} className="text-primary" />
                <span>Cancele a qualquer momento</span>
              </div>
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faCheckCircle} className="text-primary" />
                <span>Conteúdo exclusivo</span>
              </div>
            </div>
          </motion.div>

          {/* Additional Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-16 text-center"
          >
            <p className="text-foreground/70 mb-4">
              Precisa de suporte? Entre em contato conosco
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8">
              <a 
                href="mailto:suporte@melodia.com" 
                className="text-primary hover:text-primary-glow transition-colors"
              >
                suporte@melodia.com
              </a>
              <span className="hidden sm:block text-foreground/30">•</span>
              <a 
                href="tel:+5511999999999" 
                className="text-primary hover:text-primary-glow transition-colors"
              >
                +55 (11) 99999-9999
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;