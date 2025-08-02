import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { 
  DocumentTextIcon, 
  CalendarDaysIcon, 
  CurrencyRupeeIcon, 
  QuestionMarkCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon 
} from '@heroicons/react/24/outline';

const AdmissionDesk = () => {
  const { currentTheme } = useTheme();
  const [selectedGrade, setSelectedGrade] = useState('pre-kg');
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const applicationSteps = [
    {
      step: 1,
      title: "Submit Online Application",
      description: "Fill out our comprehensive online application form with student and parent details",
      icon: DocumentTextIcon,
      color: "from-blue-500 to-cyan-500",
      image: "./Admission/AdmissionImg1.jpeg"
    },
    {
      step: 2,
      title: "Document Verification",
      description: "Upload required documents and await verification from our admissions team",
      icon: DocumentTextIcon,
      color: "from-purple-500 to-pink-500",
      image: "./Admission/AdmissionImg2.jpeg"
    },
    {
      step: 3,
      title: "Assessment & Interview",
      description: "Attend the age-appropriate assessment and parent-child interview session",
      icon: DocumentTextIcon,
      color: "from-green-500 to-teal-500",
      image: "./Admission/AdmissionImg3.jpeg"
    }
  ];

  const academicCalendar = [
    { month: "April", events: ["New Academic Year Begins", "Orientation Program", "Class Allocation"] },
    { month: "May", events: ["Summer Workshops", "Library Orientation", "Health Check-ups"] },
    { month: "June", events: ["First Assessment", "Parent-Teacher Meeting", "Sports Day Preparation"] },
    { month: "July", events: ["Monsoon Safety Week", "Creative Arts Month", "Skill Development Programs"] },
    { month: "August", events: ["Independence Day Celebration", "Second Assessment", "Science Fair"] },
    { month: "September", events: ["Teachers' Day", "Cultural Week", "Mid-term Evaluations"] },
    { month: "October", events: ["Diwali Celebration", "Annual Function", "Community Service Projects"] },
    { month: "November", events: ["Children's Day", "Third Assessment", "Career Guidance Sessions"] },
    { month: "December", events: ["Winter Fest", "Annual Sports Meet", "Christmas Celebration"] },
    { month: "January", events: ["New Year Activities", "Republic Day", "Final Preparations"] },
    { month: "February", events: ["Annual Examinations", "Farewell Program", "Art Exhibition"] },
    { month: "March", events: ["Result Declaration", "Graduation Ceremony", "Summer Camp Registration"] }
  ];

  const feeStructure = {
    'pre-kg': {
      admission: 25000,
      tuition: 8000,
      development: 2000,
      transport: 3000,
      activities: 1500
    },
    'lkg-ukg': {
      admission: 30000,
      tuition: 10000,
      development: 2500,
      transport: 3000,
      activities: 2000
    },
    'primary': {
      admission: 35000,
      tuition: 12000,
      development: 3000,
      transport: 3500,
      activities: 2500
    },
    'middle': {
      admission: 40000,
      tuition: 15000,
      development: 3500,
      transport: 4000,
      activities: 3000
    },
    'senior': {
      admission: 50000,
      tuition: 18000,
      development: 4000,
      transport: 4500,
      activities: 3500
    }
  };

  const downloads = [
    { title: "Admission Form 2024-25", type: "PDF", size: "2.3 MB" },
    { title: "Fee Structure Details", type: "PDF", size: "1.8 MB" },
    { title: "Document Checklist", type: "PDF", size: "950 KB" },
    { title: "School Guidelines", type: "PDF", size: "3.2 MB" },
    { title: "Transport Routes", type: "PDF", size: "2.1 MB" },
    { title: "Uniform Guidelines", type: "PDF", size: "1.5 MB" }
  ];

  const faqs = [
    {
      question: "What is the minimum age requirement for admission?",
      answer: "Pre-KG: 2.5 years, LKG: 3.5 years, UKG: 4.5 years. Age is calculated as of March 31st of the academic year."
    },
    {
      question: "What documents are required for admission?",
      answer: "Birth certificate, previous school records, passport-size photographs, address proof, income certificate, and medical records."
    },
    {
      question: "Is there an entrance test for all grades?",
      answer: "Age-appropriate assessments are conducted for Grade I onwards. Pre-primary admissions are based on interaction and observation."
    },
    {
      question: "What is the fee payment schedule?",
      answer: "Fees can be paid quarterly, half-yearly, or annually. We also offer flexible payment plans for financial assistance cases."
    },
    {
      question: "Do you provide transportation facility?",
      answer: "Yes, we have GPS-enabled buses covering major areas of Gurugram with trained drivers and attendants."
    },
    {
      question: "What is your refund policy?",
      answer: "Admission fee is non-refundable. Other fees are refundable as per school policy if withdrawal happens before the academic year begins."
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="./Admission/AdmissionImg4.jpeg" alt="Education" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className={`text-6xl md:text-7xl font-bold ${currentTheme.textPrimaryDark} mb-6`}
          >
            Admission Desk
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Your gateway to excellence - Begin your child's transformative educational journey
          </motion.p>
        </div>
      </section>

      {/* 3-Step Application Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Simple 3-Step Application Process
          </motion.h2>

          <div className="relative">
            {/* Connection Line */}
            <div className={`hidden md:block absolute top-1/2 left-1/4 right-1/4 h-1 bg-gradient-to-r ${currentTheme.bgPrimary} transform -translate-y-1/2`}></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {applicationSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.3, duration: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-3xl p-8 border border-gray-200 shadow-2xl hover:shadow-3xl transition-all duration-300 relative z-10"
                >
                  <div className="relative mb-6">
                    <img src={step.image} alt={step.title} className="w-full h-32 object-cover rounded-lg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
                  </div>
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto`}>
                    {step.step}
                  </div>
                  <step.icon className={`w-12 h-12 ${currentTheme.textPrimary} mx-auto mb-4`} />
                  <h3 className={`text-2xl font-bold ${currentTheme.textPrimaryDark} mb-4 text-center`}>
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Year Calendar */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Academic Year Calendar 2024-25
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <img src=" ./Admission/AdmissionImg5.jpeg" alt="Academic Excellence" className="w-full h-24 object-cover rounded-lg shadow-md" />
            <img src="./Admission/AdmissionImg6.jpeg" alt="Science Fair" className="w-full h-24 object-cover rounded-lg shadow-md" />
            <img src="./Admission/AdmissionImg7.jpeg" alt="Sports Day" className="w-full h-24 object-cover rounded-lg shadow-md" />
            <img src="./Admission/AdmissionImg8.jpeg" alt="Cultural Events" className="w-full h-24 object-cover rounded-lg shadow-md" />
          </div>

          <div className="max-h-96 overflow-y-auto custom-scrollbar">
            <div className="space-y-4">
              {academicCalendar.map((month, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex flex-col md:flex-row md:items-start p-6 rounded-2xl bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className={`flex items-center justify-center w-20 h-20 rounded-full ${currentTheme.bgPrimary} text-white font-bold text-lg mb-4 md:mb-0 md:mr-6 flex-shrink-0`}>
                    {month.month.slice(0, 3)}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold ${currentTheme.textPrimaryDark} mb-3`}>{month.month}</h3>
                    <div className="space-y-2">
                      {month.events.map((event, eventIndex) => (
                        <div key={eventIndex} className="flex items-center">
                          <CalendarDaysIcon className={`w-4 h-4 ${currentTheme.textPrimary} mr-2`} />
                          <span className="text-gray-600">{event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure Explorer */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Fee Structure Explorer
          </motion.h2>

          {/* Grade Selection */}
          <div className="flex flex-wrap justify-center mb-12 gap-4">
            {[
              { key: 'pre-kg', label: 'Pre-KG' },
              { key: 'lkg-ukg', label: 'LKG-UKG' },
              { key: 'primary', label: 'Primary (I-V)' },
              { key: 'middle', label: 'Middle (VI-VIII)' },
              { key: 'senior', label: 'Senior (IX-XII)' }
            ].map((grade) => (
              <motion.button
                key={grade.key}
                onClick={() => setSelectedGrade(grade.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedGrade === grade.key
                    ? `${currentTheme.bgPrimary} text-white shadow-lg`
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {grade.label}
              </motion.button>
            ))}
          </div>

          {/* Fee Breakdown */}
          <motion.div
            key={selectedGrade}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 border border-gray-200 shadow-2xl max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className={`text-2xl font-bold ${currentTheme.textPrimaryDark} mb-6 flex items-center`}>
                  <CurrencyRupeeIcon className={`w-8 h-8 ${currentTheme.textPrimary} mr-2`} />
                  Fee Breakdown
                </h3>
                <div className="space-y-4">
                  {Object.entries(feeStructure[selectedGrade]).map(([type, amount]) => (
                    <div key={type} className="flex justify-between items-center py-3 border-b border-gray-200/20">
                      <span className="text-gray-700 capitalize">
                        {type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} Fee
                      </span>
                      <span className={`font-bold ${currentTheme.textPrimaryDark}`}>₹{amount.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center py-4 border-t-2 border-gray-300/30">
                    <span className={`text-xl font-bold ${currentTheme.textPrimaryDark}`}>Total Annual Fee</span>
                    <span className={`text-2xl font-bold ${currentTheme.textPrimary}`}>
                      ₹{Object.values(feeStructure[selectedGrade]).reduce((a, b) => a + b, 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-center">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 1 }}
                  className={`w-48 h-48 rounded-full ${currentTheme.bgPrimary} flex items-center justify-center text-white`}
                >
                  <div className="text-center">
                    <CurrencyRupeeIcon className="w-16 h-16 mx-auto mb-2" />
                    <div className="text-2xl font-bold">
                      ₹{Math.round(Object.values(feeStructure[selectedGrade]).reduce((a, b) => a + b, 0) / 12).toLocaleString()}
                    </div>
                    <div className="text-sm opacity-90">Per Month</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Download Center
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {downloads.map((download, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <DocumentTextIcon className={`w-12 h-12 ${currentTheme.textPrimary} mb-4`} />
                <h3 className={`text-lg font-bold ${currentTheme.textPrimaryDark} mb-2`}>{download.title}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{download.type}</span>
                  <span className="text-sm text-gray-500">{download.size}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full mt-4 py-2 ${currentTheme.bgPrimary} text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300`}
                >
                  Download PDF
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Common Admission Doubts
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className={`w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors duration-200`}
                >
                  <span className={`font-semibold ${currentTheme.textPrimaryDark} pr-4`}>{faq.question}</span>
                  <motion.div
                    animate={{ rotate: expandedFAQ === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDownIcon className={`w-6 h-6 ${currentTheme.textPrimary}`} />
                  </motion.div>
                </button>
                
                <motion.div
                  initial={false}
                  animate={{ height: expandedFAQ === index ? 'auto' : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="./Admission/AdmissionImg9.jpeg" alt="Campus" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            Ready to Begin the Journey?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl opacity-90 mb-12"
          >
            Take the first step towards your child's bright future
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-10 py-4 ${currentTheme.bgPrimary} text-white rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-all duration-300`}
            >
              Apply Online Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-white text-white rounded-full text-lg font-bold hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Schedule Campus Visit
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdmissionDesk;