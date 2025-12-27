import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Full Stack Developer',
    company: 'SkillDzire',
    duration: 'May 2025 - June 2025',
    technologies: [ 'JAVA','PostgreSQL','React', 'Spring Boot'],
    contributions: [
      'Developed full-stack web applications using Java, Spring Boot, and PostgreSQL',
  'Built and consumed RESTful APIs to enable smooth frontend–backend communication',
  'Designed efficient database schemas and optimized queries for better performance',
  'Implemented authentication, authorization, and role-based access control',
    ],
  },
  {
    id: 2,
    role: 'Java Developer Intern',
    company: 'FRANQLIN TECH SYSTEMS PVD',
    duration: 'Jan 2024 - Oct 2024',
    technologies: ['TypeScript', 'JAVA', 'Artificial Intelligence'],
    contributions: [
      'Developed responsive web applications for clients using modern web technologies',
  'Implemented Java and Spring Boot based backend services for scalable applications',
  'Created reusable and modular components to speed up development across projects',
  'Collaborated with team members to deliver client-focused solutions on time',
    ],
  },
  {
    id: 3,
    role: 'Software Engineering Intern',
    company: 'Internpe',
    duration: 'Jan 2023 - May 2023',
    technologies: ['Python', 'React', 'Docker'],
    contributions: [
      'Developed REST APIs for mobile application backend',
      'Participated in agile sprints and daily standups',
      'Wrote unit tests achieving 80% code coverage',
      'Contributed to documentation and knowledge base',
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-32 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// EXPERIENCE</span>
          <h2 className="section-heading">Work History</h2>
          <p className="section-subheading">
            Professional journey and industry experience
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent md:-translate-x-1/2" />

          {/* Experience Items */}
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative pl-8 md:pl-0 pb-16 last:pb-0 ${
                index % 2 === 0 ? 'md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'
              }`}
            >
              {/* Timeline Dot */}
              <div className={`absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary -translate-x-1/2 ${
                index % 2 === 0 ? 'md:-translate-x-1/2' : 'md:-translate-x-1/2'
              }`}>
                <div className="absolute inset-0 rounded-full bg-primary animate-glow-pulse" />
              </div>

              {/* Card */}
              <div className="glass-card-hover p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="skill-badge text-xs">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Contributions */}
                <ul className="space-y-2">
                  {exp.contributions.map((contribution, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {contribution}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
