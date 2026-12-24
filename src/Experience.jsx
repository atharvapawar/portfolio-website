import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Coding & Robotics Trainer', org: 'ENpower', date: 'Jun 2026 – Present',
    points: [
      'Deliver practical coding and robotics sessions for Grades 6–8 using Scratch, MIT App Inventor and introductory Arduino-based STEM activities.',
      'Guide learners through project development, debugging and testing; coordinate with school and academic teams.',
      'Design practical demonstrations to make programming and engineering concepts accessible.'
    ],
  },
  {
    role: 'Coding Teacher Intern', org: 'ENpower', date: 'Nov 2025 – Apr 2026',
    points: ['Delivered coding sessions, created learning materials and mentored students through logic-building and debugging exercises.'],
  },
  {
    role: 'Web Development Intern', org: 'KartBuddy Logistics', date: 'May 2025 – Aug 2025',
    points: [
      'Developed responsive web modules for logistics workflows and worked with Node.js, Express.js and databases to support CRUD functionality.',
      'Contributed to debugging, testing and deployment-related tasks within structured development processes.'
    ],
  },
  {
    role: 'Web Developer Intern', org: 'EasyGoLife', date: 'Oct 2024 – Dec 2024',
    points: ['Built reusable UI components and responsive pages; assisted with API integration, bug fixes and deployment support.'],
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Experience</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">My journey across software development and technical education</p>
        </header>
        <div className="max-w-4xl mx-auto relative">
          <div aria-hidden="true" className="absolute left-3 sm:left-8 top-3 bottom-3 w-0.5 bg-gray-200 dark:bg-gray-600" />
          {experiences.map((entry) => (
            <motion.article key={entry.role + entry.org} className="relative pl-9 sm:pl-16 pb-8" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.15}} transition={{duration:0.35}}>
              <span aria-hidden="true" className="absolute left-1 sm:left-6 top-7 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-800 shadow-lg" />
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 sm:p-8 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{entry.role}</h3>
                    <p className="font-semibold text-blue-600 dark:text-blue-400">{entry.org}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{entry.date}</p>
                </div>
                <ul className="space-y-2 list-disc pl-5 text-gray-600 dark:text-gray-300">
                  {entry.points.map(point => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
