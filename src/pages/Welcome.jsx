import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { GlobeAltIcon, StarIcon, PlayIcon } from '@heroicons/react/24/outline';

const Welcome = () => {
  const { currentTheme } = useTheme();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Dr. Rajesh Sharma",
      role: "IIT Delhi Professor",
      year: "Class of 2010",
      quote: "Golden Grove didn't just educate me; it transformed my thinking and prepared me for global challenges.",
      image: "./Welcome/WelcomeImg1.jpeg"
    },
    {
      name: "Priya Mehta",
      role: "Google Software Engineer",
      year: "Class of 2015",
      quote: "The tech-integrated learning at Golden Grove gave me the edge I needed in the competitive tech world.",
      image: "./Welcome/WelcomeImg2.jpeg"
    },
    {
      name: "Arjun Patel",
      role: "World Bank Economist",
      year: "Class of 2012",
      quote: "The holistic education approach here shaped my analytical thinking and global perspective.",
      image: "./Welcome/WelcomeImg3.jpeg"
    }
  ];

  const differentiators = [
    {
      title: "AI-Powered Learning",
      description: "Personalized education paths using artificial intelligence",
      icon: "🤖",
      image: "./Welcome/WelcomeImg4.jpeg"
    },
    {
      title: "Global Curriculum",
      description: "CBSE curriculum enhanced with international perspectives",
      icon: "🌍",
      image: "./Welcome/WelcomeImg5.jpeg"
    },
    {
      title: "Future-Ready Skills",
      description: "21st century skills integrated into traditional subjects",
      icon: "🚀",
      image: "./Welcome/WelcomeImg6.jpeg"
    },
    {
      title: "Innovation Labs",
      description: "State-of-the-art makerspaces and research facilities",
      icon: "🔬",
      image: "./Welcome/WelcomeImg7.jpeg"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Animated Globe */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Background Images */}
        <div className="absolute inset-0 opacity-10">
          <img src="./Welcome/WelcomeImg8.jpeg" alt="Campus" className="w-full h-full object-cover" />
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 ${currentTheme.bgPrimary} rounded-full opacity-30`}
              animate={{
                x: [0, Math.random() * 100, 0],
                y: [0, Math.random() * 100, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Animated Globe with School Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-12"
          >
            <div className="relative w-64 h-64 mx-auto">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-full h-full"
              >
                <GlobeAltIcon className={`w-full h-full ${currentTheme.primary} opacity-80`} />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className={`absolute inset-1/4 p-4 rounded-full bg-gradient-to-r ${currentTheme.gradient} shadow-2xl`}
              >
                <StarIcon className="w-full h-full text-white" />
              </motion.div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className={`text-6xl md:text-8xl font-bold ${currentTheme.primaryDark} mb-6`}
          >
            Welcome to the Future
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto"
          >
            Where tradition meets innovation, and every student becomes a pioneer of tomorrow
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-12 py-4 bg-gradient-to-r ${currentTheme.gradient} ${currentTheme.gradientHover} text-white rounded-full text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300`}
          >
            Begin Your Journey
          </motion.button>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl md:text-5xl font-bold ${currentTheme.primaryDark} text-center mb-16`}
          >
            What Makes Us Different
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differentiators.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 15,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
                }}
                className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-300"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="relative mb-6">
                  <img src={item.image} alt={item.title} className="w-full h-32 object-cover rounded-lg mb-4" />
                  <div className="text-6xl text-center">{item.icon}</div>
                </div>
                <h3 className={`text-xl font-bold ${currentTheme.primaryDark} mb-4 text-center`}>
                  {item.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CBSE Affiliation & EdTech Partners */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <h3 className={`text-2xl font-bold ${currentTheme.primaryDark} mb-8`}>
              Proudly Affiliated & Partnered With
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center">
              {['CBSE', 'Microsoft Education', 'Google for Education', 'Cambridge International', 'UNESCO', 'British Council'].map((partner, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="bg-white rounded-lg border border-gray-200 px-6 py-3 text-gray-700 font-medium text-center shadow-sm hover:shadow-md transition-all duration-300"
                >
                  {partner}
                </motion.div>
              ))}
            </div>
            
            {/* Partner Images */}
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-8">
              <img src="./Welcome/WelcomeImg9.jpeg" alt="Partner 1" className="w-full h-16 object-cover rounded-lg" />
              <img src="./Welcome/WelcomeImg10.jpeg" alt="Partner 2" className="w-full h-16 object-cover rounded-lg" />
              <img src="./Welcome/WelcomeImg11.jpeg" alt="Partner 3" className="w-full h-16 object-cover rounded-lg" />
              <img src="./Welcome/WelcomeImg12.jpeg" alt="Partner 4" className="w-full h-16 object-cover rounded-lg" />
              <img src="./Welcome/WelcomeImg13.jpeg" alt="Partner 5" className="w-full h-16 object-cover rounded-lg" />
              <img src="./Welcome/WelcomeImg14.jpeg" alt="Partner 6" className="w-full h-16 object-cover rounded-lg" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Alumni Testimonials Slider */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.primaryDark} text-center mb-16`}
          >
            Voices of Success
          </motion.h2>

          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl p-12 border border-gray-200 shadow-2xl text-center"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mb-8">
              <div className="lg:col-span-1">
                <img 
                  src={testimonials[currentTestimonial].image} 
                  alt={testimonials[currentTestimonial].name}
                  className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-gray-200 shadow-lg"
                />
              </div>
              <div className="lg:col-span-2">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className={`w-6 h-6 ${currentTheme.primary} fill-current`} />
                  ))}
                </div>
                <blockquote className={`text-xl md:text-2xl ${currentTheme.primaryDark} italic mb-6`}>
                  "{testimonials[currentTestimonial].quote}"
                </blockquote>
                <div className="text-gray-700">
                  <p className="font-bold text-lg">{testimonials[currentTestimonial].name}</p>
                  <p className="text-gray-600">{testimonials[currentTestimonial].role}</p>
                  <p className="text-gray-500 text-sm">{testimonials[currentTestimonial].year}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? `bg-gradient-to-r ${currentTheme.gradient}` 
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action with Video Background */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="absolute inset-0">
          <img src="./Welcome/WelcomeImg15.jpeg" alt="Campus Video" className="w-full h-full object-cover opacity-30" />
        </div>
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0">
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="w-full h-full opacity-10"
            style={{
              backgroundImage: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><pattern id=\"grid\" width=\"10\" height=\"10\" patternUnits=\"userSpaceOnUse\"><path d=\"M 10 0 L 0 0 0 10\" fill=\"none\" stroke=\"white\" stroke-width=\"0.5\"/></pattern></defs><rect width=\"100\" height=\"100\" fill=\"url(%23grid)\"/></svg>')",
              backgroundSize: "50px 50px"
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
              Ready to Shape Tomorrow?
            </h2>
            <p className="text-xl text-white opacity-90 mb-12 max-w-2xl mx-auto">
              Join thousands of students who are already living in the future of education
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white text-gray-900 rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
              >
                Apply Now
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border-2 border-white text-white rounded-full text-lg font-bold hover:bg-white hover:text-gray-900 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <PlayIcon className="w-5 h-5" />
                Watch Our Story
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Welcome;