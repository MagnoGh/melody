import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTimes, 
  faUser, 
  faEnvelope, 
  faLock, 
  faEye, 
  faEyeSlash,
  faMusic
} from '@fortawesome/free-solid-svg-icons';
import { faGoogle, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: isLogin ? "Login realizado!" : "Conta criada!",
      description: isLogin 
        ? "Bem-vindo de volta ao Melodia!" 
        : "Sua conta foi criada com sucesso. Bem-vindo ao Melodia!",
    });

    setIsLoading(false);
    onSuccess();
  };

  const handleSocialLogin = async (provider: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Login realizado!",
      description: `Conectado via ${provider}. Bem-vindo ao Melodia!`,
    });
    
    setIsLoading(false);
    onSuccess();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="glass-card w-full max-w-md relative"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-foreground/70 hover:text-foreground transition-all"
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mx-auto mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <FontAwesomeIcon icon={faMusic} className="text-white text-2xl" />
            </motion.div>
            <h2 className="text-3xl font-bold gradient-text mb-2">
              {isLogin ? 'Bem-vindo de volta' : 'Junte-se ao Melodia'}
            </h2>
            <p className="text-foreground/70">
              {isLogin 
                ? 'Entre na sua conta e continue sua jornada musical' 
                : 'Crie sua conta e descubra um novo mundo musical'
              }
            </p>
          </div>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <Button
              onClick={() => handleSocialLogin('Google')}
              disabled={isLoading}
              className="w-full h-12 bg-white/10 hover:bg-white/20 border border-white/20 text-foreground"
            >
              <FontAwesomeIcon icon={faGoogle} className="mr-3 text-lg" />
              Continuar com Google
            </Button>
            <Button
              onClick={() => handleSocialLogin('Facebook')}
              disabled={isLoading}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white"
            >
              <FontAwesomeIcon icon={faFacebook} className="mr-3 text-lg" />
              Continuar com Facebook
            </Button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-4 text-foreground/60 text-sm">ou</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <FontAwesomeIcon 
                  icon={faUser} 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground/50"
                />
                <Input
                  type="text"
                  name="name"
                  placeholder="Nome completo"
                  value={formData.name}
                  onChange={handleChange}
                  required={!isLogin}
                  className="pl-12 h-12 bg-background/50 border-white/10 text-foreground placeholder:text-foreground/50 focus:border-primary"
                />
              </div>
            )}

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
                className="pl-12 h-12 bg-background/50 border-white/10 text-foreground placeholder:text-foreground/50 focus:border-primary"
              />
            </div>

            <div className="relative">
              <FontAwesomeIcon 
                icon={faLock} 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground/50"
              />
              <Input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Sua senha"
                value={formData.password}
                onChange={handleChange}
                required
                className="pl-12 pr-12 h-12 bg-background/50 border-white/10 text-foreground placeholder:text-foreground/50 focus:border-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-foreground/50 hover:text-foreground transition-colors"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>

            {isLogin && (
              <div className="text-right">
                <button
                  type="button"
                  className="text-primary hover:text-primary-glow transition-colors text-sm"
                >
                  Esqueceu a senha?
                </button>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 btn-hero text-lg font-semibold"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="mr-2"
                >
                  🎵
                </motion.div>
              ) : null}
              {isLoading 
                ? (isLogin ? 'Entrando...' : 'Criando conta...') 
                : (isLogin ? 'Entrar' : 'Criar conta')
              }
            </Button>
          </form>

          {/* Toggle Form */}
          <div className="mt-6 text-center">
            <p className="text-foreground/70">
              {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}{' '}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary hover:text-primary-glow transition-colors font-semibold"
              >
                {isLogin ? 'Criar conta' : 'Fazer login'}
              </button>
            </p>
          </div>

          {/* Terms */}
          {!isLogin && (
            <p className="text-xs text-foreground/50 text-center mt-4">
              Ao criar uma conta, você concorda com nossos{' '}
              <a href="#" className="text-primary hover:underline">Termos de Uso</a>{' '}
              e{' '}
              <a href="#" className="text-primary hover:underline">Política de Privacidade</a>.
            </p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AuthModal;