import { motion } from 'framer-motion';
import { Terminal, Github, Linkedin, Twitter, Heart, Code } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-border py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-xl font-bold mb-4">
              <Terminal className="w-6 h-6 text-primary" />
              <span className="gradient-text">Portfolio</span>
            </div>
            <p className="text-muted-foreground text-sm mb-6">
              Full Stack Developer crafting digital experiences with modern technologies.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Github, href: 'https://github.com/subrahmanyam-padala' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/naga-subrahmanyam-padala' },
                { icon: Twitter, href: 'https://x.com/Subrahmanyam824' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Skills', 'Projects', 'Experience', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(`#${item.toLowerCase()}`)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-semibold mb-4">Built With</h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Vite'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-muted/50 rounded text-xs font-mono text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            © {currentYear} PADALA NAGA SUBRAHMANYAM. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Code className="w-4 h-4" />
            Built with modern web technologies
            <Heart className="w-4 h-4 text-destructive" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
