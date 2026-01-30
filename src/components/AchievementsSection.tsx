import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, ExternalLink, Star } from 'lucide-react';

const achievements = [
  {
    id: 1,
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: '2025',
    icon: Award,
    link: 'https://drive.google.com/file/d/1nIPywqGEmeG5CKwIbwOO9hA18AN9cn9B/view?usp=drivesdk',
    color: 'from-orange-500/20 to-yellow-500/20',
  },
  {
    id: 2,
    title: 'Java Language',
    issuer: 'Coursera',
    date: '2025',
    icon: Award,
    link: 'https://coursera.org/verify/9Y3CZR61EI2W',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 3,
    title: 'Hackathon GenAiVersity',
    issuer: 'JNTU-GV',
    date: '2025',
    icon: Award,
    link: 'https://drive.google.com/file/d/1Ip7SdMlgMkLdcLD-89sLD4yxIqtUL4qa/view?usp=drivesdk',
    color: 'from-yellow-500/20 to-orange-500/20',
  },
  {
    id: 4,
    title: 'Career Essentials in Generative AI byMicrosoft and LinkedIn',
    issuer: 'Self-Challenge',
    date: '2025',
    icon: Star,
    link: 'https://drive.google.com/file/d/138xOWyNBCLRremSQ3exrXNxOjotXUcgQ/view?usp=drivesdk',
    color: 'from-purple-500/20 to-pink-500/20',
  },
];

const AchievementsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="achievements" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// ACHIEVEMENTS</span>
          <h2 className="section-heading">Certifications & Awards</h2>
          <p className="section-subheading">
            Recognition and continuous learning milestones
          </p>
        </motion.div>

        {/* Main Achievements */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.a
              key={achievement.id}
              href={achievement.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-hover p-6 text-center group"
            >
              <div
                className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center`}
              >
                <achievement.icon className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                {achievement.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-1">
                {achievement.issuer}
              </p>
              <p className="text-xs text-primary font-mono">
                {achievement.date}
              </p>
              <ExternalLink className="w-4 h-4 mx-auto mt-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
