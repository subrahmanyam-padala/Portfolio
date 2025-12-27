import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Lightbulb, Rocket, Users } from 'lucide-react';

const strengths = [
  {
    icon: Code2,
    title: 'Clean Architecture',
    description: 'Writing maintainable, scalable code following SOLID principles and best practices.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solving',
    description: 'Breaking down complex challenges into elegant, efficient solutions.',
  },
  {
    icon: Rocket,
    title: 'Full Stack Expertise',
    description: 'End-to-end development from database design to responsive frontends.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Effective communication and collaborative development in agile teams.',
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// ABOUT ME</span>
          <h2 className="section-heading">Who I Am</h2>
          <p className="section-subheading">
            Passionate developer dedicated to building impactful digital experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card p-8 relative overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl" />
              
              {/* Avatar placeholder */}
              <div className="relative mb-8">
                <img
                  src="/profilepic.jpg"
                  alt="Profile"
                  className="w-32 h-32 rounded-2xl mx-auto lg:mx-0 object-cover"
                />
                <div className="absolute -bottom-2 -right-2 w-32 h-32 rounded-2xl border border-primary/30 -z-10" />
              </div>

              <h3 className="text-2xl font-bold mb-4">PADALA NAGA SUBRAHMANYAM</h3>
              <p className="text-primary font-mono text-sm mb-6">Full Stack Developer</p>
              
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Hello! I'm PADALA NAGA SUBRAHMANYAM, a passionate Full Stack Developer 
                  who thrives on turning complex problems into elegant, user-friendly solutions. 
                  With a strong foundation in modern web technologies, I specialize in building 
                  scalable applications that make a real impact.
                </p>
                <p>
                  My expertise spans the entire development stack - from crafting responsive 
                  frontends with React and TypeScript to designing robust backends with Node.js 
                  and cloud services. I believe in writing clean, maintainable code and staying 
                  current with the latest industry trends and best practices.
                </p>
                <p>
                  Beyond coding, I'm an avid learner who enjoys exploring new technologies, 
                  contributing to open-source projects, and mentoring fellow developers. 
                  When I'm not at my desk, you can find me reading tech blogs, experimenting 
                  with new frameworks, or brainstorming the next big idea.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">1+</div>
                  <div className="text-sm text-muted-foreground">Years Exp</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">2+</div>
                  <div className="text-sm text-muted-foreground">Clients</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Strengths Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {strengths.map((strength, index) => (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="glass-card-hover p-6 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <strength.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{strength.title}</h4>
                <p className="text-sm text-muted-foreground">{strength.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
