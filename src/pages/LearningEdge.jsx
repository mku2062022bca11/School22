import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { 
  AcademicCapIcon, 
  BeakerIcon, 
  ComputerDesktopIcon, 
  PlayIcon,
  DocumentArrowDownIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

const LearningEdge = () => {
  const { currentTheme } = useTheme();
  const [activeGrade, setActiveGrade] = useState(0);
  const [activeModel, setActiveModel] = useState('experiential');

  const academicRoadmap = [
    {
      grade: "Pre-KG",
      age: "2.5-3.5 years",
      focus: "Play-based Learning",
      description: "Foundation building through creative play and exploration",
      image: "./LearningEdge/LearningImg1.jpeg",
      highlights: ["Sensory Development", "Social Skills", "Basic Motor Skills", "Language Introduction"]
    },
    {
      grade: "LKG",
      age: "3.5-4.5 years", 
      focus: "Social Skills Development",
      description: "Building interpersonal skills and emotional intelligence",
      image: "./LearningEdge/LearningImg2.jpeg",
      highlights: ["Group Activities", "Communication", "Emotional Awareness", "Creative Expression"]
    },
    {
      grade: "UKG",
      age: "4.5-5.5 years",
      focus: "School Readiness",
      description: "Preparing for formal education with structured learning",
      image: "./LearningEdge/LearningImg3.jpeg",
      highlights: ["Pre-Reading Skills", "Number Concepts", "Following Instructions", "Independence"]
    },
    {
      grade: "Grade I-II",
      age: "6-8 years",
      focus: "Foundation Building", 
      description: "Core literacy and numeracy skill development",
      image: " ./LearningEdge/LearningImg4.jpeg",
      highlights: ["Reading & Writing", "Basic Math", "Science Curiosity", "Art & Craft"]
    },
    {
      grade: "Grade III-V",
      age: "8-11 years",
      focus: "Core Concepts",
      description: "Strengthening fundamental academic concepts",
      image: " ./LearningEdge/LearningImg5.jpeg",
      highlights: ["Advanced Reading", "Problem Solving", "Scientific Method", "Cultural Studies"]
    },
    {
      grade: "Grade VI-VIII", 
      age: "11-14 years",
      focus: "Middle School Excellence",
      description: "Developing critical thinking and analytical skills",
      image: "./LearningEdge/LearningImg6.jpeg",
      highlights: ["Abstract Thinking", "Research Skills", "Technology Integration", "Leadership"]
    },
    {
      grade: "Grade IX-X",
      age: "14-16 years", 
      focus: "CBSE Board Preparation",
      description: "Intensive preparation for board examinations",
      image: "./LearningEdge/LearningImg7.jpeg",
      highlights: ["Board Exam Prep", "Subject Mastery", "Time Management", "Stress Management"]
    },
    {
      grade: "Grade XI-XII",
      age: "16-18 years",
      focus: "Career Specialization", 
      description: "Stream-focused learning for career preparation",
      image: "./LearningEdge/LearningImg8.jpeg",
      highlights: ["Stream Selection", "Career Guidance", "College Prep", "Life Skills"]
    }
  ];

  const pedagogyModels = {
    experiential: {
      title: "Experiential Learning",
      description: "Learning through direct experience, reflection, and application",
      image: "./LearningEdge/LearningImg9.jpeg",
      features: [
        "Hands-on laboratory experiments",
        "Field trips and outdoor education", 
        "Project-based assessments",
        "Real-world problem solving",
        "Collaborative group activities"
      ]
    },
    cbse: {
      title: "CBSE-Integrated Curriculum",
      description: "Comprehensive CBSE curriculum enhanced with 21st-century skills",
      image: "./LearningEdge/LearningImg10.jpeg",
      features: [
        "NCERT textbook mastery",
        "Board exam preparation",
        "Continuous assessment (CCE)",
        "Subject-wise skill development", 
        "Academic excellence tracking"
      ]
    },
    tech: {
      title: "Tech-Augmented Learning",
      description: "Technology-enhanced education for the digital age",
      image: "./LearningEdge/LearningImg11.jpeg",
      features: [
        "AI-powered personalized learning",
        "Virtual reality classrooms",
        "Coding and robotics programs",
        "Digital assessment tools",
        "Interactive smart boards"
      ]
    }
  };

  const curriculumDownloads = [
    { title: "Pre-Primary Curriculum", subtitle: "Pre-KG to UKG", size: "2.1 MB" },
    { title: "Primary Curriculum", subtitle: "Grade I to V", size: "3.4 MB" },
    { title: "Middle School Curriculum", subtitle: "Grade VI to VIII", size: "4.2 MB" },
    { title: "Senior School Curriculum", subtitle: "Grade IX to XII", size: "5.8 MB" }
  ];

  const nepAlignment = [
    {
      title: "Multidisciplinary Learning",
      description: "Breaking silos between subjects for holistic understanding",
      icon: "🔗",
      image: "./LearningEdge/LearningImg12.jpeg"
    },
    {
      title: "Critical Thinking", 
      description: "Developing analytical and problem-solving capabilities",
      icon: "🧠",
      image: "./LearningEdge/LearningImg13.jpeg"
    },
    {
      title: "Creative Expression",
      description: "Nurturing artistic and innovative talents",
      icon: "🎨", 
      image: "./LearningEdge/LearningImg14.jpeg"
    },
    {
      title: "Environmental Awareness",
      description: "Building consciousness about sustainability",
      icon: "🌱",
      image: "./LearningEdge/LearningImg15.jpeg"
    },
    {
      title: "Global Citizenship",
      description: "Preparing students for an interconnected world", 
      icon: "🌍",
      image: "./LearningEdge/LearningImg16.jpeg"
    },
    {
      title: "Digital Literacy",
      description: "Essential skills for the digital economy",
      icon: "💻",
      image: "./LearningEdge/LearningImg17.jpeg"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="./LearningEdge/LearningImg18.jpeg" alt="Learning" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className={`text-6xl md:text-7xl font-bold ${currentTheme.textPrimaryDark} mb-6`}
          >
            Our Learning Edge
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Pioneering education that combines time-tested pedagogy with cutting-edge innovation
          </motion.p>
        </div>
      </section>

      {/* Academic Journey Roadmap Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Academic Journey Roadmap
          </motion.h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className={`absolute left-1/2 transform -translate-x-1/2 w-1 h-full ${currentTheme.bgPrimary}`}></div>
            
            <div className="space-y-16">
              {academicRoadmap.map((stage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white rounded-3xl p-8 border border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-300"
                    >
                      <div className="mb-6">
                        <img src={stage.image} alt={stage.grade} className="w-full h-32 object-cover rounded-lg" />
                      </div>
                      <div className={`text-3xl font-bold ${currentTheme.textPrimary} mb-2`}>
                        {stage.grade}
                      </div>
                      <div className="text-gray-600 mb-2">{stage.age}</div>
                      <h3 className={`text-xl font-bold ${currentTheme.textPrimaryDark} mb-3`}>
                        {stage.focus}
                      </h3>
                      <p className="text-gray-600 mb-4">{stage.description}</p>
                      <div className="space-y-2">
                        {stage.highlights.map((highlight, hlIndex) => (
                          <div key={hlIndex} className="flex items-center">
                            <CheckCircleIcon className={`w-4 h-4 ${currentTheme.textPrimary} mr-2`} />
                            <span className="text-sm text-gray-600">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className={`absolute left-1/2 transform -translate-x-1/2 w-8 h-8 ${currentTheme.bgPrimary} rounded-full border-4 border-white shadow-lg z-10`}></div>
                  
                  <div className="w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Tabbed Pedagogy Models */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Teaching Philosophy
          </motion.h2>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full p-2 border border-gray-200 shadow-lg">
              {Object.keys(pedagogyModels).map((model) => (
                <motion.button
                  key={model}
                  onClick={() => setActiveModel(model)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeModel === model
                      ? `${currentTheme.bgPrimary} text-white shadow-lg`
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {pedagogyModels[model].title}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeModel}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <img
                src={pedagogyModels[activeModel].image}
                alt={pedagogyModels[activeModel].title}
                className="rounded-3xl shadow-2xl w-full h-80 object-cover"
              />
            </div>
            
            <div>
              <h3 className={`text-3xl font-bold ${currentTheme.textPrimaryDark} mb-6`}>
                {pedagogyModels[activeModel].title}
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {pedagogyModels[activeModel].description}
              </p>
              
              <div className="space-y-4">
                <h4 className={`text-xl font-bold ${currentTheme.textPrimaryDark} mb-4`}>Features:</h4>
                {pedagogyModels[activeModel].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-center"
                  >
                    <div className={`w-3 h-3 rounded-full ${currentTheme.bgPrimary} mr-4`}></div>
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Classroom Experience Video */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Classroom Experience
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="./LearningEdge/LearningImg19.jpeg"
                alt="Smart Classroom"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-20 h-20 ${currentTheme.bgPrimary} rounded-full flex items-center justify-center shadow-2xl`}
                >
                  <PlayIcon className="w-8 h-8 text-white ml-1" />
                </motion.button>
              </div>
            </div>
            <div className="text-center mt-8">
              <h3 className={`text-2xl font-bold ${currentTheme.textPrimaryDark} mb-4`}>
                A Day in Our Smart Classroom
              </h3>
              <p className="text-gray-600">
                See how technology enhances traditional learning in our state-of-the-art classrooms
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Curriculum Downloads */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Curriculum Downloads
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {curriculumDownloads.map((curriculum, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-3xl p-8 border border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-300 text-center cursor-pointer"
              >
                <DocumentArrowDownIcon className={`w-16 h-16 ${currentTheme.textPrimary} mx-auto mb-6`} />
                <h3 className={`text-xl font-bold ${currentTheme.textPrimaryDark} mb-2`}>
                  {curriculum.title}
                </h3>
                <p className="text-gray-600 mb-4">{curriculum.subtitle}</p>
                <div className="text-sm text-gray-500 mb-6">PDF • {curriculum.size}</div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 ${currentTheme.bgPrimary} text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300`}
                >
                  Download PDF
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEP-2020 Alignment Visual Blocks */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-8`}
          >
            NEP-2020 Alignment
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg text-gray-600 text-center mb-16 max-w-4xl mx-auto"
          >
            Our curriculum is fully aligned with the National Education Policy 2020, ensuring our students receive education that meets the highest national standards while preparing them for global opportunities.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {nepAlignment.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className="bg-white rounded-3xl p-8 border border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-500 text-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="mb-6">
                  <img src={item.image} alt={item.title} className="w-full h-32 object-cover rounded-lg mb-4" />
                  <div className="text-6xl">{item.icon}</div>
                </div>
                
                <h3 className={`text-xl font-bold ${currentTheme.textPrimaryDark} mb-4`}>
                  {item.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="./LearningEdge/LearningImg20.jpeg" alt="Education" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            Experience Our Learning Edge
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl opacity-90 mb-12"
          >
            Discover how our innovative approach to education can transform your child's learning journey
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-10 py-4 ${currentTheme.bgPrimary} text-white rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-all duration-300`}
            >
              Schedule a Visit
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-white text-white rounded-full text-lg font-bold hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Download Brochure
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LearningEdge;