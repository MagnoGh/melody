## Partipantes
- Otávio magno RM 566149
- Mikael de Albuquerque Santana RM 566507
- Felipe Ramalho Junqueira Berto RM 562148


Uma landing page moderna e vibrante para o app de música Melodia, criada com React, TypeScript, Tailwind CSS, Framer Motion e muita amizade.

##  Funcionalidades

###  Design System Moderno
- **Cores vibrantes**: Gradientes roxo/rosa inspirados na música
- **Animações fluidas**: Powered by Framer Motion
- **Responsive design**: Funciona perfeitamente em todos os dispositivos
- **Tema dark**: Design elegante com glassmorphism

###  Seções Implementadas

 **Header Fixo**
   - Logo animado do Melodia
   - Navegação responsiva com menu mobile
   - Efeito de transparência no scroll

**Hero Section**
   - Título impactante "Melodia: Sua Música, Sua Forma"
   - Botões de CTA com animações
   - Imagem hero gerada por IA
   - Estatísticas impressionantes
   - Elementos flutuantes musicais

 **Benefícios**
   - 6 principais vantagens do app
   - Ícones do Font Awesome
   - Cards com efeito glass e hover

 **Funcionalidades**
   - Apresentação detalhada de recursos
   - Layout em grid responsivo
   - Animações de entrada sequenciais

 **Depoimentos**
   - 3 depoimentos de usuários reais
   - Fotos geradas por IA
   - Avaliações com estrelas
   - Indicadores de confiança

 **Formulário de Contato**
   - Newsletter signup
   - Validação de formulário
   - Toast notifications
   - Design glassmorphism

 **Rodapé Completo**
   - Links para redes sociais
   - Links de download (App Store/Google Play)
   - Informações legais
   - Links úteis

##  Tecnologias Utilizadas

- **React 18** com TypeScript
- **Tailwind CSS** para estilização
- **Framer Motion** para animações
- **Font Awesome** para ícones
- **Google Fonts** (Inter & Poppins)
- **Vite** para desenvolvimento rápido
- **Radix UI** para componentes acessíveis

##  Design System

### Cores Principais
```css
--primary: 266 100% 70%     /* Roxo vibrante */
--secondary: 316 100% 70%   /* Rosa vibrante */
--accent: 200 100% 70%      /* Azul água */
```

### Gradientes
- **Primário**: `linear-gradient(135deg, hsl(266 100% 70%), hsl(316 100% 70%))`
- **Secundário**: `linear-gradient(135deg, hsl(200 100% 70%), hsl(266 100% 70%))`
- **Hero**: Background com gradiente escuro para contraste

### Efeitos Especiais
- **Glass Cards**: Backdrop blur com transparência
- **Glow Effects**: Sombras coloridas nos botões
- **Floating Animations**: Elementos que flutuam suavemente
- **Hover Transitions**: Transformações em hover

##  Responsividade

- **Mobile First**: Design otimizado para dispositivos móveis
- **Tablet**: Layout adaptado para telas médias
- **Desktop**: Experiência completa em telas grandes
- **4K**: Suporte a resoluções altas

##  Performance

- **Lazy Loading**: Imagens carregadas sob demanda
- **Otimização CSS**: Purging automático de classes não utilizadas
- **Code Splitting**: Carregamento otimizado de componentes
- **Web Vitals**: Otimizado para métricas do Google

##  Como Executar

1. **Clone o repositório**
   ```bash
   git clone <YOUR_GIT_URL>
   cd <YOUR_PROJECT_NAME>
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute o projeto**
   ```bash
   npm run dev
   ```

4. **Abra no navegador**
   ```
   http://localhost:8080
   ```

##  Build para Produção

```bash
npm run build
```

## 🔧 Customização

### Cores
Edite as variáveis CSS em `src/index.css` para personalizar as cores:

```css
:root {
  --primary: 266 100% 70%;
  --secondary: 316 100% 70%;
  --accent: 200 100% 70%;
}
```

### Conteúdo
- **Textos**: Edite os arquivos de componentes em `src/components/`
- **Imagens**: Substitua as imagens em `src/assets/`
- **Dados**: Modifique os arrays de dados nos componentes

### Animações
As animações podem ser ajustadas modificando os objetos de animação do Framer Motion nos componentes.

##  Contato & Suporte

- **Email**: suporte@melodia.com
- **Telefone**: +55 (11) 4002-8922
- **Website**: [melodia.com](https://melodia.com)

##  Diferenciais Técnicos

- **SEO Otimizado**: Meta tags e estrutura semântica
- **Acessibilidade**: ARIA labels e navegação por teclado
- **Cross-browser**: Compatível com todos os navegadores modernos
- **PWA Ready**: Estrutura preparada para Progressive Web App

---
