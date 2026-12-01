import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cloud, Code2, Target } from 'lucide-react';

const About: React.FC = () => {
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
    <section id="about" className="py-20 bg-gray-50 dark:bg-slate-800">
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
            About{' '}
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Me
            </span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Turning cutting-edge AI, cloud serverless systems, and full-stack engineering into
            reliable, business-ready products
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg leading-relaxed text-gray-700 dark:text-gray-300"
            >
              I'm a Computer Science graduate from the University of Colombo School of Computing
              (UCSC) working at the intersection of AI engineering, cloud architecture, and full
              stack software development. I take full ownership of the delivery lifecycle—from
              gathering requirements directly with clients to designing, testing, and deploying
              production systems.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg leading-relaxed text-gray-700 dark:text-gray-300"
            >
              At Deltone Solutions (Remote, Australia) and Panaceata (Colombo), I have built
              real-time AI telephony and voice assistants using LiveKit, Amazon Bedrock, Hume AI,
              ElevenLabs, and Twilio, alongside serverless AWS invoice extraction pipelines (Lambda,
              S3, SES) and legacy ASP.NET-to-Next.js CRM migrations with 3CX and Xero integrations.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg leading-relaxed text-gray-700 dark:text-gray-300"
            >
              Across full stack engineering, I architect multi-tenant ERP platforms, e-commerce
              applications, custom MCP servers, and RAG workflows backed by PostgreSQL, Microsoft
              SQL Server, Playwright end-to-end tests, Jest unit suites, and automated CI/CD.
            </motion.p>
          </motion.div>

          {/* Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="grid gap-6"
          >
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <Brain className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold ml-4">AI &amp; Voice Systems</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Production Voice AI agents, RAG architectures, LangChain/LangGraph workflows, and
                custom MCP servers built with LiveKit, Amazon Bedrock, Hume AI, ElevenLabs, and
                OpenAI.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-emerald-100 dark:bg-emerald-900 rounded-lg">
                  <Cloud className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold ml-4">Cloud &amp; Serverless</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Event-driven AWS serverless architectures using Lambda, S3, SES, SQS, ECS,
                CloudFormation, and Cognito, paired with Docker, Terraform, and CI/CD pipelines.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
                  <Code2 className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-semibold ml-4">Full Stack Delivery</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                End-to-end web and mobile platforms with Next.js, React, Angular, NestJS, and
                Spring Boot, backed by multi-tenant feature flagging, audit systems, and Playwright
                plus Jest QA.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <Target className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold ml-4">Role Focus</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Focused on AI Engineer, Cloud Engineer, and Full Stack Software Engineer roles where
                agentic automation, scalable cloud systems, and product ownership drive impact.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
