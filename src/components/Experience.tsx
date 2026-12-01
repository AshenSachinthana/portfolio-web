import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Software Engineer (Contract)',
      company: 'Deltone Solutions',
      location: 'Remote, Australia',
      period: 'March 2026 - Present',
      type: 'Contract',
      description:
        'Collaborating directly with the client to deliver real-time Voice AI telephony, serverless AWS document automation, and a full legacy CRM migration from ASP.NET to Next.js.',
      achievements: [
        'Developed an AI-powered virtual receptionist using LiveKit that answers inbound calls, identifies existing customers, routes callers to their assigned account manager or department, and captures after-hours orders and enquiries',
        'Engineered a serverless AI invoice processing pipeline using AWS Lambda, S3, and SES; a pre-filter Lambda validates incoming emails against skip lists and keyword rules and extracts PDF attachments for a downstream extractor Lambda',
        'Implemented a multi-engine PDF text extraction strategy (pdfplumber -> PyMuPDF -> Tesseract OCR fallback) parsing invoice numbers, suppliers, dates, line items, and GST totals into Microsoft SQL Server',
        'Migrated a legacy ASP.NET CRM platform to Next.js, recreating SSRS / Report Builder reports with full feature parity and building a customisable grid widget dashboard',
        'Integrated 3CX (call data) and Xero (invoice data) APIs into CRM business reporting, and replaced Windows Service and Task Scheduler jobs with serverless AWS Lambda functions and Amazon SES',
      ],
      technologies: [
        'Next.js',
        'LiveKit',
        'AWS Lambda',
        'AWS S3',
        'Amazon SES',
        'Python',
        'pdfplumber',
        'PyMuPDF',
        'Tesseract OCR',
        'Microsoft SQL Server',
        '3CX API',
        'Xero API',
        'TypeScript',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'Panaceata',
      location: 'Colombo, Sri Lanka',
      period: 'November 2024 - Present',
      type: 'Full-time',
      description:
        'Owning end-to-end delivery across AI voice assistants, speech evaluation platforms, enterprise ERP, and e-commerce systems—from client discovery through architecture, automated testing, and multi-tenant deployment.',
      achievements: [
        'Built an AI-powered voice assistant (Amazon Bedrock, Hume AI, Twilio) and medical chatbot integrated with Tebra systems via SOAP APIs, enabling patients to access hospital info and book appointments via phone or chat',
        'Developed DebateMate, an AI platform validating students’ debating skills by processing uploaded voice recordings with ElevenLabs speech AI and AI evaluation feedback',
        'Developed a comprehensive ERP management system using Angular, NestJS, and PostgreSQL, featuring a dynamic reporting module with customisable filters, data exports, and visual analytics',
        'Designed and built an in-house ticketing system to replace Freshdesk, reducing support tooling costs by 80%, alongside a feature-rich e-commerce platform',
        'Architected multi-tenant deployment infrastructure with feature flagging, backend audit logs with archive tables and database triggers, and centralized frontend-to-backend error logging',
        'Established a quality assurance framework with Playwright end-to-end tests and Jest unit suites, improving software reliability across releases',
      ],
      technologies: [
        'Amazon Bedrock',
        'Hume AI',
        'ElevenLabs',
        'Twilio',
        'Angular',
        'NestJS',
        'PostgreSQL',
        'Playwright',
        'Jest',
        'AWS',
        'Docker',
        'SOAP APIs',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="experience" className="py-20">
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
            Work{' '}
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Experience
            </span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Production experience across AI systems, AWS serverless architecture, and full-stack
            software engineering
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-800 pb-12 last:pb-0"
            >
              <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-2 top-2"></div>

              <motion.div
                className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5, scale: 1.01 }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {exp.title}
                      </h3>
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-3">
                      {exp.company}
                    </p>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <Briefcase className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                    Key Achievements:
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <motion.li
                        key={achIndex}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: achIndex * 0.05 }}
                      >
                        <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 rounded-full text-sm font-medium"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Future Goals */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="mt-16 max-w-4xl mx-auto"
        >
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-slate-800 dark:to-slate-700 p-8 rounded-xl"
          >
            <h3 className="text-2xl font-bold mb-4 text-center">Looking Forward</h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 text-center leading-relaxed">
              Focused on AI Engineering, Cloud &amp; Serverless Architecture, and Full Stack
              Development—building production Voice AI agents, agentic LLM workflows, and scalable
              cloud-native systems that solve real business problems.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
