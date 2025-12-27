import { motion } from 'framer-motion';

interface GlowingOrbProps {
  color: string;
  size: number;
  position: { x: string; y: string };
  delay?: number;
}

const GlowingOrb = ({ color, size, position, delay = 0 }: GlowingOrbProps) => {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: position.x,
        top: position.y,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: 'blur(60px)',
      }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.6, 0.3],
        x: [0, 30, 0, -30, 0],
        y: [0, -20, 0, 20, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  );
};

export default GlowingOrb;
