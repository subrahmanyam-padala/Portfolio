import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, FileText, Send, Sparkles } from 'lucide-react';
import MagneticButton from './MagneticButton';

const roles = [
  'Full Stack Developer',
  'Frontend Developer',
  'Software Developer',
  'Problem Solver',
];

const FloatingIcon = ({ children, delay = 0, x = 0, y = 0 }: { children: React.ReactNode; delay?: number; x?: number; y?: number }) => (
  <motion.div
    className="absolute hidden lg:flex items-center justify-center"
    style={{ left: `${x}%`, top: `${y}%` }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay + 0.5, duration: 0.5, type: 'spring' }}
  >
    <motion.div
      animate={{
        y: [0, -15, 0],
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{
        duration: 5 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="glass-card p-4 backdrop-blur-xl"
    >
      {children}
    </motion.div>
  </motion.div>
);

const HeroSection = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
      style={{ opacity }}
    >
      <motion.div
        className="max-w-5xl mx-auto text-center relative z-10"
        style={{ y, x: springX, rotateX: springY, rotateY: springX }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass-card text-sm group cursor-pointer interactive"
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px hsl(185 100% 50% / 0.3)' }}
        >
          <motion.span
            className="w-2 h-2 bg-primary rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-muted-foreground group-hover:text-primary transition-colors">
            Available for opportunities
          </span>
          <Sparkles className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
          className="flex flex-col items-center justify-center gap-8 mb-6"
        >
          <motion.span
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-center"
          >
            Hi, I'm
          </motion.span>

          <motion.div
            className="flex items-center gap-4 md:gap-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.span
              className="gradient-text text-3xl md:text-4xl lg:text-5xl font-bold leading-tight relative inline-block cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              PADALA NAGA SUBRAHMANYAM
              <motion.span
                className="absolute -inset-2 rounded-lg"
                initial={{ opacity: 0 }}
                whileHover={{
                  opacity: 1,
                  background: 'linear-gradient(135deg, hsl(185 100% 50% / 0.1), hsl(263 70% 50% / 0.1))',
                }}
              />
            </motion.span>

            <div className="relative">
              <motion.img
                src="/profilepic.jpg"
                alt="Profile"
                className="w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full object-cover border-4 border-primary/20"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
              <motion.div
                className="absolute -inset-2 rounded-full border-2 border-primary/30"
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Typing Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="h-12 md:h-16 mb-8 flex items-center justify-center"
        >
          <motion.span
            className="text-2xl md:text-4xl font-mono text-primary"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {'<'}
          </motion.span>
          <span className="text-2xl md:text-4xl font-mono mx-2">
            {displayedText}
            <motion.span
              className="border-r-2 border-primary ml-1"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              &nbsp;
            </motion.span>
          </span>
          <motion.span
            className="text-2xl md:text-4xl font-mono text-primary"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {'/>'}
          </motion.span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          I craft scalable web applications with clean architecture and modern technologies.
          <br />
          <span className="text-primary">Transforming complex problems</span> into elegant, user-centric solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton onClick={scrollToProjects}>
            <motion.button
              className="glow-button flex items-center gap-2 relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View Projects</span>
              <ArrowDown className="w-4 h-4 relative z-10 group-hover:animate-bounce" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>
          </MagneticButton>

          <MagneticButton>
            <motion.a
              href="https://drive.google.com/your-resume-link"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-button-outline flex items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileText className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              Download Resume
            </motion.a>
          </MagneticButton>

          <MagneticButton onClick={scrollToContact}>
            <motion.button
              className="glow-button-outline flex items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Contact Me
            </motion.button>
          </MagneticButton>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground cursor-pointer interactive"
            onClick={scrollToProjects}
            whileHover={{ scale: 1.1 }}
          >
            <span className="text-sm font-mono">scroll</span>
            <motion.div
              className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2"
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-primary"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <FloatingIcon delay={0} x={5} y={25}>
        <span className="text-primary font-mono text-sm">{'{ code }'}</span>
      </FloatingIcon>

      <FloatingIcon delay={0.5} x={85} y={30}>
        <span className="text-secondary font-mono text-sm">{'<build />'}</span>
      </FloatingIcon>

      <FloatingIcon delay={1} x={10} y={70}>
        <span className="text-neon-pink font-mono text-sm">{'// create'}</span>
      </FloatingIcon>

      <FloatingIcon delay={1.5} x={88} y={65}>
        <span className="text-primary font-mono text-sm">{'=> ship'}</span>
      </FloatingIcon>
    </motion.section>
  );
};

export default HeroSection;
