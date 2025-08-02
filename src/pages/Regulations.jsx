import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import {
  BookOpenIcon,
  ClockIcon,
  UserIcon,
  ExclamationTriangleIcon,
  DocumentTextIcon,
  ScaleIcon,
} from "@heroicons/react/24/outline";

const Regulations = () => {
  const { currentTheme } = useTheme();
  const [activeCard, setActiveCard] = useState(null);
  const [flipbookPage, setFlipbookPage] = useState(0);

  const regulationCards = [
    {
      title: "Dress Code",
      icon: UserIcon,
      color: "from-blue-500 to-cyan-500",
      description: "Professional attire guidelines for all students",
      details: [
        "School uniform mandatory Monday to Friday",
        "Sports attire for PE classes and sports activities",
        "Formal dress for special occasions and events",
        "Proper grooming and hygiene standards",
        "No excessive jewelry or accessories",
        "Hair should be neat and well-maintained",
      ],
    },
    {
      title: "Attendance Policy",
      icon: ClockIcon,
      color: "from-green-500 to-teal-500",
      description: "Regular attendance requirements and procedures",
      details: [
        "Minimum 85% attendance required for promotion",
        "Late arrivals must report to office first",
        "Medical certificates required for extended absence",
        "Parent notification for consecutive absences",
        "Make-up work policy for excused absences",
        "Punctuality rewards and recognition",
      ],
    },
    {
      title: "Code of Conduct",
      icon: ScaleIcon,
      color: "from-purple-500 to-pink-500",
      description: "Expected behavior and disciplinary guidelines",
      details: [
        "Respect for teachers, staff, and fellow students",
        "Academic integrity and honest practices",
        "Proper use of school facilities and resources",
        "No bullying, harassment, or discrimination",
        "Digital citizenship and online behavior",
        "Environmental responsibility and sustainability",
      ],
    },
    {
      title: "Academic Standards",
      icon: BookOpenIcon,
      color: "from-orange-500 to-red-500",
      description: "Learning expectations and assessment criteria",
      details: [
        "Regular homework completion and submission",
        "Active participation in class discussions",
        "Adherence to assignment deadlines",
        "Academic honesty in all assessments",
        "Proper citation and research practices",
        "Continuous learning and improvement mindset",
      ],
    },
  ];

  const grievanceSteps = [
    {
      step: 1,
      title: "Initial Concern",
      description: "Student or parent identifies an issue or concern",
      icon: "📝",
      process:
        "Submit concern through student portal or direct communication with class teacher",
    },
    {
      step: 2,
      title: "Teacher Discussion",
      description: "Discussion with relevant teacher or department head",
      icon: "👥",
      process:
        "Schedule meeting within 48 hours to discuss the matter directly",
    },
    {
      step: 3,
      title: "Administrative Review",
      description: "If unresolved, escalate to administrative level",
      icon: "🏢",
      process:
        "Vice Principal or Principal reviews the case with documented evidence",
    },
    {
      step: 4,
      title: "Parent Conference",
      description: "Formal meeting with parents and administration",
      icon: "🤝",
      process: "Structured discussion to find mutually acceptable resolution",
    },
    {
      step: 5,
      title: "Resolution & Follow-up",
      description: "Implementation of agreed solution with monitoring",
      icon: "✅",
      process:
        "Document resolution and establish follow-up timeline for effectiveness",
    },
  ];

  const handbookPages = [
    {
      title: "Welcome Message",
      content:
        "Dear Parents and Students, Welcome to OB365 School's comprehensive guide to our policies and procedures...",
    },
    {
      title: "Communication Guidelines",
      content:
        "Effective communication between school and home is essential for student success. Here are our established channels...",
    },
    {
      title: "Parent Involvement",
      content:
        "We strongly encourage active parent participation in your child's educational journey through various programs...",
    },
    {
      title: "Emergency Procedures",
      content:
        "In case of emergencies, OB365 School follows strict protocols to ensure student and staff safety...",
    },
  ];

  const circulars = [
    {
      title: "CBSE Board Exam Schedule 2024-25",
      date: "March 15, 2024",
      type: "Academic",
      urgent: true,
      description:
        "Detailed examination schedule and preparation guidelines for Grade X and XII students",
    },
    {
      title: "Summer Vacation Activities",
      date: "March 10, 2024",
      type: "General",
      urgent: false,
      description:
        "Holiday homework, recommended reading lists, and optional skill development programs",
    },
    {
      title: "Parent-Teacher Conference",
      date: "March 8, 2024",
      type: "Academic",
      urgent: true,
      description:
        "Scheduled meetings to discuss student progress and academic performance",
    },
    {
      title: "New Health & Safety Protocols",
      date: "March 5, 2024",
      type: "Policy",
      urgent: true,
      description: "Updated guidelines for campus health and safety measures",
    },
  ];

  const policies = [
    {
      title: "Privacy Policy",
      category: "Legal",
      description:
        "How we collect, use, and protect student and parent information",
      icon: "🔒",
    },
    {
      title: "Digital Learning Policy",
      category: "Technology",
      description:
        "Guidelines for online learning platforms and digital resource usage",
      icon: "💻",
    },
    {
      title: "Anti-Bullying Policy",
      category: "Safety",
      description:
        "Comprehensive measures to prevent and address bullying incidents",
      icon: "🛡️",
    },
    {
      title: "Assessment & Evaluation",
      category: "Academic",
      description:
        "Grading criteria, assessment methods, and progress evaluation",
      icon: "📊",
    },
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentTheme.bg} pt-20`}>
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className={`text-6xl md:text-7xl font-bold ${currentTheme.text} mb-6`}
          >
            Regulations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={`text-xl ${currentTheme.text} opacity-80 max-w-3xl mx-auto`}
          >
            Clear guidelines and policies that create a safe, respectful, and
            conducive learning environment
          </motion.p>
        </div>
      </section>

      {/* Regulation Cards Layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Essential Guidelines
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {regulationCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                onClick={() =>
                  setActiveCard(activeCard === index ? null : index)
                }
                className={`cursor-pointer ${currentTheme.card} rounded-3xl p-8 border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300`}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${card.color} flex items-center justify-center mb-6 mx-auto`}
                >
                  <card.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3
                  className={`text-xl font-bold ${currentTheme.text} text-center mb-4`}
                >
                  {card.title}
                </h3>

                <p
                  className={`${currentTheme.text} opacity-75 text-center mb-6`}
                >
                  {card.description}
                </p>

                <motion.div
                  initial={false}
                  animate={{ height: activeCard === index ? "auto" : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  {activeCard === index && (
                    <div className="pt-4 border-t border-gray-200/20">
                      <ul className="space-y-3">
                        {card.details.map((detail, detailIndex) => (
                          <motion.li
                            key={detailIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: detailIndex * 0.1,
                              duration: 0.3,
                            }}
                            className={`flex items-start text-sm ${currentTheme.text} opacity-80`}
                          >
                            <div
                              className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.color} mr-3 mt-2 flex-shrink-0`}
                            ></div>
                            {detail}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Grievance Redressal Diagram */}
      <section
        className={`py-20 ${currentTheme.card} border-y ${currentTheme.border}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Grievance Redressal Process
          </motion.h2>

          <div className="relative">
            {/* Connection Lines */}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {grievanceSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  className={`${currentTheme.card} rounded-3xl p-6 border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300 relative z-10 text-center`}
                >
                  <div className="text-6xl mb-4">{step.icon}</div>

                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-r ${currentTheme.accent} flex items-center justify-center text-white font-bold text-lg mb-4 mx-auto`}
                  >
                    {step.step}
                  </div>

                  <h3 className={`text-lg font-bold ${currentTheme.text} mb-3`}>
                    {step.title}
                  </h3>

                  <p className={`${currentTheme.text} opacity-75 text-sm mb-4`}>
                    {step.description}
                  </p>

                  <div
                    className={`p-3 rounded-lg bg-gradient-to-r ${currentTheme.accent} bg-opacity-10`}
                  >
                    <p className={`${currentTheme.text} text-xs`}>
                      {step.process}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Animated Flipbook - Parent-Teacher Handbook */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Parent-Teacher Handbook
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className={`${currentTheme.card} rounded-3xl p-8 border ${currentTheme.border} shadow-2xl`}
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className={`text-2xl font-bold ${currentTheme.text}`}>
                {handbookPages[flipbookPage].title}
              </h3>
              <div className="flex items-center space-x-4">
                <span className={`${currentTheme.text} opacity-60`}>
                  Page {flipbookPage + 1} of {handbookPages.length}
                </span>
                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      setFlipbookPage(Math.max(0, flipbookPage - 1))
                    }
                    disabled={flipbookPage === 0}
                    className={`px-4 py-2 rounded-lg ${currentTheme.text} opacity-60 hover:opacity-100 disabled:opacity-30 transition-opacity`}
                  >
                    Previous
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      setFlipbookPage(
                        Math.min(handbookPages.length - 1, flipbookPage + 1)
                      )
                    }
                    disabled={flipbookPage === handbookPages.length - 1}
                    className={`px-4 py-2 rounded-lg ${currentTheme.text} opacity-60 hover:opacity-100 disabled:opacity-30 transition-opacity`}
                  >
                    Next
                  </motion.button>
                </div>
              </div>
            </div>

            <motion.div
              key={flipbookPage}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className={`${currentTheme.text} opacity-80 leading-relaxed text-lg`}
            >
              {handbookPages[flipbookPage].content}
            </motion.div>

            <div className="flex justify-center mt-8 space-x-2">
              {handbookPages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setFlipbookPage(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === flipbookPage
                      ? `bg-gradient-to-r ${currentTheme.accent}`
                      : `${currentTheme.text} opacity-30`
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* School & CBSE Circulars Viewer */}
      <section
        className={`py-20 ${currentTheme.card} border-y ${currentTheme.border}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Recent Circulars & Announcements
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {circulars.map((circular, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
                className={`${currentTheme.card} rounded-2xl p-6 border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300 relative`}
              >
                {circular.urgent && (
                  <div className="absolute top-4 right-4">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center"
                    >
                      <ExclamationTriangleIcon className="w-3 h-3 mr-1" />
                      URGENT
                    </motion.div>
                  </div>
                )}

                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-full bg-gradient-to-r ${currentTheme.accent} bg-opacity-20`}
                  >
                    <DocumentTextIcon
                      className={`w-6 h-6 ${currentTheme.text}`}
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          circular.type === "Academic"
                            ? "bg-blue-100 text-blue-800"
                            : circular.type === "Policy"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {circular.type}
                      </span>
                      <span
                        className={`${currentTheme.text} opacity-60 text-sm`}
                      >
                        {circular.date}
                      </span>
                    </div>

                    <h3
                      className={`text-lg font-bold ${currentTheme.text} mb-3`}
                    >
                      {circular.title}
                    </h3>

                    <p
                      className={`${currentTheme.text} opacity-75 text-sm leading-relaxed`}
                    >
                      {circular.description}
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`mt-4 px-4 py-2 bg-gradient-to-r ${currentTheme.accent} text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300`}
                    >
                      Read Full Circular
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal & Digital Policy Blocks */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Policies & Legal Framework
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {policies.map((policy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className={`${currentTheme.card} rounded-3xl p-8 border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-500 text-center`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="text-6xl mb-6">{policy.icon}</div>

                <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                  {policy.title}
                </h3>

                <div
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${
                    policy.category === "Legal"
                      ? "bg-red-100 text-red-800"
                      : policy.category === "Technology"
                      ? "bg-blue-100 text-blue-800"
                      : policy.category === "Safety"
                      ? "bg-green-100 text-green-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {policy.category}
                </div>

                <p
                  className={`${currentTheme.text} opacity-75 leading-relaxed mb-6`}
                >
                  {policy.description}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-2 bg-gradient-to-r ${currentTheme.accent} text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300`}
                >
                  View Policy
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            Questions About Our Policies?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl opacity-90 mb-12"
          >
            We're here to help clarify any regulations or policies you'd like to
            understand better
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-purple-900 rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              Contact Administration
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-white text-white rounded-full text-lg font-bold hover:bg-white hover:text-purple-900 transition-all duration-300"
            >
              Download Handbook
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Regulations;
