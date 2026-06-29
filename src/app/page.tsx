"use client";

import { motion, Variants } from "framer-motion";
import { Code, ExternalLink, Mail, FileText, Briefcase, GraduationCap, ChevronRight } from "lucide-react";

const EXPERIENCES = [
  {
    id: 1,
    role: "Senior Frontend Developer",
    company: "TechNova Solutions",
    period: "2021 - Present",
    description: "Led the development of a high-performance React application, improving load times by 40%. Mentored junior developers and established code quality standards.",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    id: 2,
    role: "UI/UX Developer",
    company: "Creative Digital",
    period: "2019 - 2021",
    description: "Designed and implemented interactive interfaces using Vue.js and Tailwind CSS. Collaborated closely with the design team to ensure pixel-perfect implementation.",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    id: 3,
    role: "B.Sc. in Computer Science",
    company: "University of Technology",
    period: "2015 - 2019",
    description: "Graduated with honors. Specialized in human-computer interaction and web technologies.",
    icon: <GraduationCap className="w-5 h-5" />,
  }
];

const PROJECTS = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory management, secure payments, and an intuitive admin dashboard.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A drag-and-drop Kanban board application with collaborative features and real-time updates.",
    tech: ["React", "Firebase", "Framer Motion"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: 3,
    title: "AI Chat Interface",
    description: "A conversational UI for a machine learning model, featuring streaming responses and markdown support.",
    tech: ["Next.js", "OpenAI API", "CSS Modules"],
    github: "https://github.com",
    live: "https://example.com",
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  }
};

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50 font-sans selection:bg-indigo-500/30">
      
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-black/70 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-cyan-500">
            Portfolio.
          </span>
          <div className="flex gap-4">
            <a href="mailto:hello@example.com" className="p-2 text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors">
              <Code className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-24 space-y-32">
        
        {/* Hero Section */}
        <motion.section 
          initial="hidden" 
          animate="visible" 
          variants={containerVariants}
          className="flex flex-col items-start gap-6 max-w-3xl"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-sm font-medium border border-indigo-200 dark:border-indigo-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Available for new opportunities
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight">
            Hi, I&apos;m a <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500">
              Frontend Developer
            </span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
            I craft responsive, accessible, and performant web experiences. Passionate about UI/UX design, clean code, and modern JavaScript frameworks like React and Next.js.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors">
              View Projects <ChevronRight className="w-4 h-4" />
            </a>
            <a href="/resume.pdf" target="_blank" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white font-semibold border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-sm">
              <FileText className="w-4 h-4" /> Resume
            </a>
          </motion.div>
        </motion.section>

        {/* Experience & Qualifications */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-12"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold">Experience & Qualifications</h2>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">My professional journey and education.</p>
          </motion.div>

          <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-3 md:ml-4 space-y-12">
            {EXPERIENCES.map((exp) => (
              <motion.div key={exp.id} variants={itemVariants} className="relative pl-8 md:pl-12">
                <div className="absolute -left-4 md:-left-5 top-1 flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-indigo-500 shadow-sm">
                  {exp.icon}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                  <h3 className="text-xl font-semibold">{exp.role}</h3>
                  <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 rounded-full self-start sm:self-auto">
                    {exp.period}
                  </span>
                </div>
                <h4 className="text-lg font-medium text-zinc-600 dark:text-zinc-400 mb-3">{exp.company}</h4>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section 
          id="projects"
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-12"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold">Selected Projects</h2>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">Some of the recent work I&apos;m proud of.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <motion.div 
                key={project.id} 
                variants={itemVariants}
                className="group flex flex-col justify-between bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-colors shadow-sm hover:shadow-md"
              >
                <div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="px-2.5 py-1 text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">
                      <Code className="w-4 h-4" /> Code
                    </a>
                    <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact CTA */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="relative overflow-hidden bg-zinc-900 dark:bg-zinc-900/50 rounded-3xl p-8 md:p-16 text-center border border-zinc-800"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 pointer-events-none" />
          
          <motion.div variants={itemVariants} className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Let&apos;s build something together.</h2>
            <p className="text-zinc-400 text-lg">
              Feel free to reach out if you&apos;re looking for a developer, have a question, or simply want to connect.
            </p>
            <a href="mailto:hello@example.com" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-zinc-900 font-bold hover:bg-zinc-100 transition-all hover:scale-105 shadow-lg">
              <Mail className="w-5 h-5" /> Say Hello
            </a>
          </motion.div>
        </motion.section>

      </main>
      
      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 text-center text-zinc-500 dark:text-zinc-500 text-sm">
        <p>© {new Date().getFullYear()} Frontend Developer. All rights reserved.</p>
      </footer>
    </div>
  );
}
