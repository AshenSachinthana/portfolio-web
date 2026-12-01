import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const Certifications: React.FC = () => {
  const certifications = [
    {
      title: 'AWS Certified Cloud Practitioner',
      category: 'Cloud & AWS',
      description:
        'Foundational certification covering AWS cloud architecture, serverless services, IAM security, billing, and operational best practices.',
      skills: ['AWS Cloud', 'IAM & Security', 'Cloud Architecture'],
    },
    {
      title: 'Deep Agents with LangGraph',
      category: 'AI & Agentic Systems',
      description:
        'Building stateful, multi-step AI agents and tool-using agentic workflows using LangGraph.',
      skills: ['LangGraph', 'Agentic AI', 'Stateful Workflows'],
    },
    {
      title: 'Amazon Q Developer Certificate',
      category: 'AI Developer Tools',
      description:
        'Applying Amazon Q Developer for AI-assisted software engineering, code generation, and cloud workflows.',
      skills: ['Amazon Q', 'AI-Assisted Development', 'AWS'],
    },
    {
      title: 'AWS Educate Introduction to Cloud 101',
      category: 'Cloud Fundamentals',
      description:
        'Core cloud computing concepts, compute/storage building blocks, and AWS service fundamentals.',
      skills: ['Cloud Fundamentals', 'Compute & Storage', 'AWS'],
    },
    {
      title: 'React.js Essential Training',
      category: 'LinkedIn Learning',
      description:
        'Component architecture, state management, hooks, and modern frontend application patterns in React.',
      skills: ['React', 'Hooks', 'Frontend Architecture'],
    },
    {
      title: 'Java Object Oriented Programming',
      category: 'LinkedIn Learning & Great Learning',
      description:
        'Object-oriented design principles, encapsulation, inheritance, polymorphism, and clean Java engineering.',
      skills: ['Java', 'OOP', 'Software Design'],
    },
    {
      title: 'Introduction to Database and SQL',
      category: 'Great Learning',
      description:
        'Relational database modeling, normalization, joins, and structured query writing with SQL.',
      skills: ['SQL', 'Relational Modeling', 'Querying'],
    },
    {
      title: 'Introduction to NoSQL',
      category: 'Great Learning',
      description:
        'Non-relational data models, document stores, and choosing NoSQL databases for scalable workloads.',
      skills: ['NoSQL', 'Document Databases', 'Data Modeling'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Certifications
            </span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Verified credentials across AWS Cloud, Agentic AI, Full Stack Development, and Databases
          </motion.p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              variants={itemVariants}
              className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              whileHover={{ y: -5, scale: 1.01 }}
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-3.5 w-3.5 text-white" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug mb-1">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">
                      {cert.category}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Continuous Learning Summary */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="text-center"
        >
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-slate-700 p-8 rounded-xl shadow-lg max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Continuous Learning Across AI, Cloud &amp; Engineering
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Pairing hands-on production delivery in Voice AI, agentic workflows, and AWS
              serverless systems with structured credentials in cloud computing, LangGraph,
              frontend engineering, and relational/NoSQL databases.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
