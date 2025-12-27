import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'Java', level: 75 },
      { name: 'C++', level: 70 },
      { name: 'SQL', level: 88 },
    ],
    color: 'hsl(185 100% 50%)',
  },
  {
    title: 'Frontend Technologies',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 88 },
      { name: 'Vue.js', level: 80 },
      { name: 'SCSS', level: 85 },
    ],
    color: 'hsl(263 70% 50%)',
  },
  {
    title: 'Backend Technologies',
    skills: [
      { name: 'Spring Boot', level: 90 },
      { name: 'Express.js', level: 88 },
      { name: 'Django', level: 75 },
      { name: 'FastAPI', level: 80 },
      { name: 'Node.js', level: 78 },
      { name: 'REST APIs', level: 92 },
    ],
    color: 'hsl(330 100% 60%)',
  },
  {
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', level: 88 },
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 82 },
      { name: 'Firebase', level: 80 },
    ],
    color: 'hsl(185 100% 50%)',
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git', level: 92 },
      { name: 'Docker', level: 80 },
      { name: 'Linux', level: 85 },
      { name: 'Postman', level: 88 },
      { name: 'VS Code', level: 95 },
    ],
    color: 'hsl(263 70% 50%)',
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', level: 78 },
      { name: 'Vercel', level: 90 },
      { name: 'Netlify', level: 88 },
      { name: 'GitHub Actions', level: 82 },
    ],
    color: 'hsl(330 100% 60%)',
  },
];

const SkillBadge = ({ skill, categoryColor, delay }: { skill: { name: string; level: number }; categoryColor: string; delay: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 30 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay, type: 'spring', stiffness: 200 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative group interactive"
    >
      <motion.div
        className="px-4 py-2.5 rounded-xl font-mono text-sm cursor-pointer relative overflow-hidden"
        style={{
          background: 'hsl(var(--dark-elevated))',
          border: '1px solid hsl(var(--border))',
        }}
        animate={{
          borderColor: isHovered ? categoryColor : 'hsl(var(--border))',
          boxShadow: isHovered ? `0 0 25px ${categoryColor}40, 0 0 50px ${categoryColor}20` : 'none',
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Skill level indicator */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 rounded-full"
          style={{ backgroundColor: categoryColor }}
          initial={{ width: 0 }}
          animate={{ width: isHovered ? `${skill.level}%` : 0 }}
          transition={{ duration: 0.5 }}
        />

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 opacity-0 rounded-xl"
          style={{
            background: `radial-gradient(circle at center, ${categoryColor}20 0%, transparent 70%)`,
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
        />

        <span className="relative z-10">{skill.name}</span>

        {/* Skill percentage tooltip */}
        <motion.div
          className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs font-mono"
          style={{
            backgroundColor: categoryColor,
            color: 'hsl(var(--dark-base))',
          }}
          initial={{ opacity: 0, y: 5, scale: 0.9 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 5,
            scale: isHovered ? 1 : 0.9,
          }}
        >
          {skill.level}%
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const SkillCategory = ({ category, index }: { category: typeof skillCategories[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, type: 'spring' }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass-card p-6 relative group overflow-hidden"
    >
      {/* Animated border */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `linear-gradient(135deg, ${category.color}30, transparent, ${category.color}30)`,
          opacity: 0,
        }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Background glow */}
      <motion.div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full"
        style={{
          background: `radial-gradient(circle, ${category.color}20 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          opacity: isHovered ? 0.5 : 0.2,
        }}
        transition={{ duration: 0.5 }}
      />

      <motion.h3
        className="text-lg font-semibold mb-6 flex items-center gap-3 relative"
        animate={{ x: isHovered ? 5 : 0 }}
      >
        <motion.span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: category.color }}
          animate={{
            scale: isHovered ? [1, 1.3, 1] : 1,
            boxShadow: isHovered ? `0 0 15px ${category.color}` : 'none',
          }}
          transition={{ duration: 0.5 }}
        />
        {category.title}
      </motion.h3>

      <div className="flex flex-wrap gap-3 relative">
        {category.skills.map((skill, skillIndex) => (
          <SkillBadge
            key={skill.name}
            skill={skill}
            categoryColor={category.color}
            delay={index * 0.1 + skillIndex * 0.05}
          />
        ))}
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-32 px-6 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{
            background: 'radial-gradient(circle, hsl(185 100% 50% / 0.05) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            className="text-primary font-mono text-sm mb-4 block"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.1 }}
          >
            {'// SKILLS'}
          </motion.span>
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Tech Stack
          </motion.h2>
          <motion.p
            className="section-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Technologies and tools I use to bring ideas to life
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <SkillCategory key={category.title} category={category} index={categoryIndex} />
          ))}
        </div>

        {/* Proficiency Bars */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8"
        >
          <h3 className="text-xl font-semibold mb-8 text-center">Proficiency Overview</h3>
          <div className="grid gap-8 max-w-3xl mx-auto">
            {[
              { name: 'Frontend Development', level: 92, color: 'hsl(185 100% 50%)' },
              { name: 'Backend Development', level: 88, color: 'hsl(263 70% 50%)' },
              { name: 'Database Management', level: 85, color: 'hsl(330 100% 60%)' },
              { name: 'DevOps & Cloud', level: 75, color: 'hsl(185 100% 50%)' },
            ].map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between mb-3">
                  <span className="font-mono text-sm">{skill.name}</span>
                  <motion.span
                    className="font-mono text-sm"
                    style={{ color: skill.color }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden relative">
                  {/* Background glow */}
                  <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.3 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    viewport={{ once: true }}
                    style={{
                      background: `linear-gradient(90deg, ${skill.color}50 0%, transparent 100%)`,
                      width: `${skill.level}%`,
                    }}
                  />
                  <motion.div
                    className="h-full rounded-full relative"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    style={{
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}CC)`,
                      boxShadow: `0 0 20px ${skill.color}50`,
                    }}
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                      }}
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
