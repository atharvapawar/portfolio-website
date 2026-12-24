import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Cosmic Learning Lab', status: 'Full-stack prototype', mark: 'CL', color: 'from-blue-600 to-indigo-800',
    description: 'Education-platform prototype exploring student and trainer workflows, with React interfaces and Node.js / PostgreSQL foundations.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/atharvapawar/Cosmic-Learning',
  },
  {
    title: 'Thinkboard Notes API', status: 'Local learning project', mark: 'TB', color: 'from-indigo-600 to-purple-800',
    description: 'Built and tested CRUD endpoints for a notes app, with separate routes and controllers, request validation and HTTP response handling.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'Footwear Store', status: 'Frontend project', mark: 'FS', color: 'from-emerald-600 to-teal-800',
    description: 'Responsive storefront with product search, filters, wishlist and cart interactions. Demonstrates practical user-interface workflows.',
    technologies: ['Web frontend', 'Responsive UI'],
    github: 'https://github.com/atharvapawar/Footwear-Store',
  },
  {
    title: 'Dashboard Project', status: 'Frontend learning project', mark: 'DB', color: 'from-slate-600 to-blue-800',
    description: 'Dashboard interface built while practicing Next.js, TypeScript and web UI fundamentals.',
    technologies: ['Next.js', 'TypeScript'],
    github: 'https://github.com/atharvapawar/Dashboard-Project-Next.js',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-white dark:bg-gray-900">
      <div className="container mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">Selected work and learning projects that demonstrate my software engineering skills</p>
        </header>
        <div className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {projects.map((p) => (
            <motion.article key={p.title} className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:0.35}}>
              <div className={`bg-gradient-to-br ${p.color} min-h-40 flex flex-col items-center justify-center p-6 text-white`}>
                <span aria-hidden="true" className="text-4xl font-bold tracking-wider">{p.mark}</span>
                <span className="mt-3 rounded-full border border-white/40 px-3 py-1 text-sm font-medium">{p.status}</span>
              </div>
              <div className="flex-1 flex flex-col p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{p.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">{p.description}</p>
                <ul aria-label="Technologies" className="flex flex-wrap gap-2 mb-6">
                  {p.technologies.map(tech => <li key={tech} className="px-3 py-1 rounded-full text-sm font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">{tech}</li>)}
                </ul>
                {p.github ? <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-auto self-start btn-primary" aria-label={`View ${p.title} repository on GitHub`}>View on GitHub</a>
                  : <p className="mt-auto text-sm text-gray-500 dark:text-gray-400">Practiced locally; public repository not yet available.</p>}
              </div>
            </motion.article>
          ))}
        </div>
        <div className="text-center"><a href="https://github.com/atharvapawar" target="_blank" rel="noopener noreferrer" className="inline-block btn-secondary">View GitHub profile</a></div>
      </div>
    </section>
  );
}
