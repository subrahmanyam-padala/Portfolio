import { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, ChevronDown, ChevronUp, Zap, Eye } from 'lucide-react';
import TiltCard from './TiltCard';

const projects = [
  {
    id: 1,
    title: 'AI Job Recommendations',
    summary: 'An intelligent platform that recommends relevant job opportunities based on user skills, experience, and preferences.',
    techStack: ['Java', 'Spring Boot', 'React', 'MongoDB', 'Machine Learning'],
    problem: 'Job seekers struggled to find relevant opportunities due to mismatched skills, overwhelming job listings, and lack of personalization.',
    solution: 'Built an AI-powered recommendation system using machine learning concepts, Spring Boot APIs, and MongoDB to match user profiles with relevant job opportunities.',
    features: ['Personalized job recommendations',
  'Skill-based job matching',
  'User profile and resume analysis',
  'Advanced job filtering and ranking',
  'Scalable and flexible data storage using MongoDB'],
    workflow: 'User registers → Skills & profile stored in MongoDB → Recommendation logic processes data → Jobs ranked → Personalized results shown on frontend',
    role: 'Full Stack Developer – Designed system architecture, developed Spring Boot backend, integrated MongoDB, and built responsive frontend.',
    github: 'https://github.com/subrahmanyam-padala/AI-Job-Recommendation',
    demo: 'https://ai-job-recommendatio.netlify.app/',
    gradient: 'from-neon-cyan/30 via-neon-purple/20 to-neon-cyan/30',
    accentColor: 'hsl(185 100% 50%)',
  },
  {
    id: 2,
    title: 'Stock Market Simulator',
    summary: 'A virtual trading platform that allows users to simulate stock market trading with real-time-like data and portfolio tracking.',
    techStack: ['Java', 'React', 'PostgreSQL', 'REST APIs'],
    problem: 'Beginners and learners needed a risk-free environment to understand stock market trading, portfolio management, and market behavior.',
    solution: 'Developed a stock market simulation system using Spring Boot and React that enables users to trade virtual stocks, track performance, and analyze market trends without financial risk.',
    features: [
   'Virtual stock trading with simulated market data',
   'Real-time portfolio and balance tracking',
   'Buy and sell order management',
   'Transaction history and performance analytics',
   'User authentication and dashboard'
   ],
    workflow: 'User logs in → Views stock prices → Places buy/sell order → Portfolio updated → Transaction recorded → Performance displayed',
    role: 'Full Stack Developer – Designed system architecture, developed backend APIs using Spring Boot, implemented trading logic, and built responsive frontend.',

    github: 'https://github.com/subrahmanyam-padala/Stock_market_Simulator',
    demo: 'https://stockmarketsimulatornew.netlify.app/',
    gradient: 'from-neon-purple/30 via-neon-pink/20 to-neon-purple/30',
    accentColor: 'hsl(263 70% 50%)',
  },
  {
    id: 3,
    title: 'Movie Review Application',
    summary: 'A full-stack application that allows users to browse movies, submit reviews, and rate films using a modern frontend and scalable backend.',
    techStack: ['React', 'Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'JWT'],
    problem: 'Users needed an intuitive platform to explore movies and share reviews with secure authentication and efficient data handling.',
    solution: 'Developed a full-stack Movie Review system with a React frontend and Spring Boot backend, enabling seamless user interaction and secure review management.',
    features: [
   'Responsive React-based user interface',
   'Movie listing, search, and details view',
   'User review and rating submission',
   'JWT-based authentication and authorization',
   'Scalable data storage using MongoDB'
   ], 
    workflow: 'User browses movies → React frontend sends API request → Spring Boot processes logic → MongoDB stores data → Updated reviews displayed',
    role: 'Full Stack Developer – Built React frontend, designed REST APIs, implemented backend logic, and integrated MongoDB.',
    github: 'https://github.com/subrahmanyam-padala/Movie_Review_API',
    demo: 'https://movie-review-api1.netlify.app/',
    gradient: 'from-neon-pink/30 via-neon-cyan/20 to-neon-pink/30',
    accentColor: 'hsl(330 100% 60%)',
  },
  {
    id: 4,
    title: 'AI Farming System',
    summary: 'An AI-powered smart farming solution that helps farmers make data-driven decisions to improve crop yield and resource efficiency.',
    techStack: ['Python', 'Machine Learning', 'React', 'Spring Boot', 'MongoDB'],
    problem: 'Farmers faced challenges in predicting crop health, optimizing irrigation, and reducing losses due to unpredictable environmental conditions.',
    solution: 'Developed an AI-driven farming system that analyzes soil data, weather patterns, and crop conditions to provide smart recommendations through a user-friendly platform.',
    features: [
   'Crop health monitoring and prediction',
   'Smart irrigation recommendations',
   'Weather-based farming insights',
   'Soil data analysis and alerts',
   'Farmer dashboard with actionable insights'
   ],
   workflow: 'Farmer inputs data → Sensors/weather data collected → AI model analyzes patterns → Recommendations generated → Results shown on dashboard',
    role: 'Full Stack Developer – Designed system architecture, integrated AI models, developed backend services, and built responsive frontend.',
    github: 'https://github.com/subrahmanyam-padala/AI-Farming',
    demo: 'https://analytics-demo.vercel.app',
    gradient: 'from-neon-cyan/30 via-neon-purple/20 to-neon-pink/30',
    accentColor: 'hsl(185 100% 50%)',
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15, type: 'spring', stiffness: 100 }}
      viewport={{ once: true, margin: '-50px' }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <TiltCard className="h-full">
        <div className="glass-card overflow-hidden h-full relative">
          {/* Animated border gradient */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `linear-gradient(135deg, ${project.accentColor} / 0.3, transparent, ${project.accentColor} / 0.3)`,
              padding: '1px',
            }}
          />

          {/* Project Header */}
          <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
            {/* Animated background pattern */}
            <motion.div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle at 20% 50%, hsl(185 100% 50% / 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(263 70% 50% / 0.2) 0%, transparent 50%)',
              }}
              animate={{
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.5 }}
            />

            {/* Project number */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{
                scale: isHovered ? 1.2 : 1,
                opacity: isHovered ? 0.15 : 0.1,
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-8xl font-bold text-foreground">
                {project.id.toString().padStart(2, '0')}
              </span>
            </motion.div>

            {/* Tech stack chips */}
            <motion.div
              className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              {project.techStack.slice(0, 4).map((tech, techIndex) => (
                <motion.span
                  key={tech}
                  className="px-3 py-1.5 bg-background/90 backdrop-blur-sm rounded-lg text-xs font-mono border border-border/50"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.4 + techIndex * 0.05 }}
                  whileHover={{
                    scale: 1.1,
                    borderColor: project.accentColor,
                    boxShadow: `0 0 15px ${project.accentColor}40`,
                  }}
                >
                  {tech}
                </motion.span>
              ))}
              {project.techStack.length > 4 && (
                <motion.span
                  className="px-3 py-1.5 bg-background/90 backdrop-blur-sm rounded-lg text-xs font-mono"
                  whileHover={{ scale: 1.1 }}
                >
                  +{project.techStack.length - 4}
                </motion.span>
              )}
            </motion.div>

            {/* Hover overlay icons */}
            <motion.div
              className="absolute top-4 right-4 flex gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
              transition={{ duration: 0.3 }}
            >
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center border border-border/50"
                whileHover={{ scale: 1.1, borderColor: 'hsl(185 100% 50%)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5" />
              </motion.a>
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center border border-border/50"
                whileHover={{ scale: 1.1, borderColor: 'hsl(185 100% 50%)' }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </div>

          {/* Project Content */}
          <div className="p-6">
            <motion.h3
              className="text-xl font-bold mb-2 flex items-center gap-2"
              whileHover={{ x: 5 }}
            >
              {project.title}
              <motion.span
                animate={{ rotate: isHovered ? 45 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <Zap className="w-4 h-4 text-primary" />
              </motion.span>
            </motion.h3>
            <p className="text-muted-foreground text-sm mb-4">{project.summary}</p>

            {/* Links */}
            <div className="flex gap-4 mb-4">
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group/link"
                whileHover={{ x: 3 }}
              >
                <Github className="w-4 h-4 group-hover/link:rotate-12 transition-transform" />
                Code
              </motion.a>
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group/link"
                whileHover={{ x: 3 }}
              >
                <Eye className="w-4 h-4 group-hover/link:scale-110 transition-transform" />
                Demo
              </motion.a>
            </div>

            {/* Expand Button */}
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-primary text-sm font-medium group/btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative">
                {isExpanded ? 'Show Less' : 'View Details'}
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </span>
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.span>
            </motion.button>

            {/* Expanded Content */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 space-y-4 border-t border-border mt-4">
                    {[
                      { label: 'Problem', content: project.problem },
                      { label: 'Solution', content: project.solution },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <h4 className="text-sm font-semibold text-primary mb-2 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item.label}
                        </h4>
                        <p className="text-sm text-muted-foreground">{item.content}</p>
                      </motion.div>
                    ))}

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h4 className="text-sm font-semibold text-primary mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        Key Features
                      </h4>
                      <ul className="grid grid-cols-2 gap-2">
                        {project.features.map((feature, featureIndex) => (
                          <motion.li
                            key={feature}
                            className="text-sm text-muted-foreground flex items-center gap-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + featureIndex * 0.05 }}
                          >
                            <motion.span
                              className="w-1.5 h-1.5 bg-primary rounded-full"
                              animate={{ scale: [1, 1.5, 1] }}
                              transition={{ delay: 0.4 + featureIndex * 0.1, duration: 0.3 }}
                            />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <h4 className="text-sm font-semibold text-primary mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        My Role
                      </h4>
                      <p className="text-sm text-muted-foreground">{project.role}</p>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-32 px-6 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ filter: 'blur(100px)' }}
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
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            {'// PROJECTS'}
          </motion.span>
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Featured Work
          </motion.h2>
          <motion.p
            className="section-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            A selection of projects that showcase my expertise and problem-solving abilities
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
