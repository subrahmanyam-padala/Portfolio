import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, Clock, Tag } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'Building Scalable Microservices',
    excerpt: 'A comprehensive guide to designing and implementing microservices architecture for modern web applications.',
    category: 'Backend',
    readTime: '8 min',
    date: 'Oct 2025',
    gradient: 'from-neon-cyan/20 to-neon-purple/20',
  },
  {
    id: 2,
    title: ' React Performance Optimization',
    excerpt: 'Learn advanced techniques to optimize your React applications for lightning-fast user experiences.',
    category: 'Frontend',
    readTime: '6 min',
    date: 'Nov 2025',
    gradient: 'from-neon-purple/20 to-neon-pink/20',
  },
  {
    id: 3,
    title: 'Database Design Patterns',
    excerpt: 'Essential database patterns and practices for building applications that scale with your business.',
    category: 'Database',
    readTime: '10 min',
    date: 'Sep 2025',
    gradient: 'from-neon-pink/20 to-neon-cyan/20',
  },
  {
    id: 4,
    title: 'My Journey: From Beginner to Full Stack',
    excerpt: 'Sharing my personal experience and lessons learned while transitioning to a full stack developer role.',
    category: 'Career',
    readTime: '5 min',
    date: ' June 2025',
    gradient: 'from-neon-cyan/20 via-neon-purple/20 to-neon-pink/20',
  },
];

const BlogSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="blog" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// BLOG</span>
          <h2 className="section-heading">Latest Articles</h2>
          <p className="section-subheading">
            Thoughts, tutorials, and insights from my development journey
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-hover overflow-hidden group cursor-pointer"
            >
              {/* Header with gradient */}
              <div className={`h-32 bg-gradient-to-br ${post.gradient} relative`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <span className="text-8xl font-bold">{post.id.toString().padStart(2, '0')}</span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="flex items-center gap-1 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full text-xs font-mono">
                    <Tag className="w-3 h-3" />
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 text-primary text-sm font-medium">
                  Read More
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Coming Soon Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-muted-foreground mt-12"
        >
          More articles coming soon. Stay tuned!
        </motion.p>
      </div>
    </section>
  );
};

export default BlogSection;
