import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, ExternalLink, Medal, Trophy, Star } from 'lucide-react';

const achievements = [
  {
    id: 1,
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: '2025',
    icon: Award,
    link: 'https://www.credly.com/badges/702482ee-cca8-4d8b-972c-75b8a4dfdec3/public_url',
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
    link: '#',
    color: 'from-yellow-500/20 to-orange-500/20',
  },
  {
    id: 4,
    title: '100 Days of Code',
    issuer: 'Self-Challenge',
    date: '2025',
    icon: Star,
    link: '#',
    color: 'from-purple-500/20 to-pink-500/20',
  },
];

const certifications = [
  'Data Structures',
  'Responsive Web Design',
  'React - The Complete Guide',
  'C programing',
  'MongoDB',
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
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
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
              <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center`}>
                <achievement.icon className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                {achievement.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-1">{achievement.issuer}</p>
              <p className="text-xs text-primary font-mono">{achievement.date}</p>
              <ExternalLink className="w-4 h-4 mx-auto mt-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </motion.a>
          ))}
        </div>

        {/* Additional Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card p-8"
        >
          <h3 className="text-xl font-bold mb-6 text-center">Additional Certifications</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert, index) => (
              <motion.span
                key={cert}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                className="skill-badge"
              >
                {cert}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsSection;
