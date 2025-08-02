import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { 
  PencilSquareIcon, 
  HomeIcon, 
  UserGroupIcon, 
  TrophyIcon,
  MusicalNoteIcon,
  ChevronLeftIcon,
  ChevronRightIcon 
} from '@heroicons/react/24/outline';

const StudentPulse = () => {
  const { currentTheme } = useTheme();
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentSlide, setCurrentSlide] = useState(0);

  const blogPosts = [
    {
      title: "My Journey Through the Science Fair",
      author: "Ananya Sharma, Grade X",
      category: "academics",
      excerpt: "Participating in the annual science fair opened my eyes to the wonders of innovation...",
      image: "./StudentPulse/StudentImg1.jpeg",
      date: "March 15, 2024",
      readTime: "3 min read"
    },
    {
      title: "House Championship Victory",
      author: "Rohan Gupta, Grade XI",
      category: "sports",
      excerpt: "Our Blue House's victory in the inter-house championship was a testament to teamwork...",
      image: "./StudentPulse/StudentImg2.jpeg",
      date: "March 10, 2024",
      readTime: "4 min read"
    },
    {
      title: "Art Exhibition Success",
      author: "Kavya Reddy, Grade IX",
      category: "arts",
      excerpt: "The annual art exhibition showcased incredible talent from students across all grades...",
      image: "./StudentPulse/StudentImg3.jpeg",
      date: "March 8, 2024",
      readTime: "2 min read"
    },
    {
      title: "Community Service Day",
      author: "Arjun Singh, Grade XII",
      category: "community",
      excerpt: "Our visit to the local orphanage taught us valuable lessons about giving back...",
      image: "./StudentPulse/StudentImg4.jpeg",
      date: "March 5, 2024",
      readTime: "5 min read"
    }
  ];

  const dayInLife = [
    {
      time: "7:00 AM",
      activity: "Morning Assembly",
      description: "Start the day with motivational thoughts and announcements",
      image: "./StudentPulse/StudentImg5.jpeg"
    },
    {
      time: "8:00 AM",
      activity: "Interactive Classes",
      description: "Engaging lessons with smart boards and digital tools",
      image: "./StudentPulse/StudentImg6.jpeg"
    },
    {
      time: "12:00 PM",
      activity: "Lunch & Recreation",
      description: "Nutritious meals and playtime with friends",
      image: "./StudentPulse/StudentImg7.jpeg"
    },
    {
      time: "2:00 PM",
      activity: "Lab Sessions",
      description: "Hands-on experiments and practical learning",
      image: "./StudentPulse/StudentImg8.jpeg"
    },
    {
      time: "3:30 PM",
      activity: "Extra-Curriculars",
      description: "Music, dance, sports, and club activities",
      image: "./StudentPulse/StudentImg9.jpeg"
    }
  ];

  const houses = [
    {
      name: "Sapphire House",
      color: "from-blue-500 to-blue-700",
      motto: "Wisdom Through Knowledge",
      captain: "Priya Patel, Grade XII",
      achievements: ["Inter-House Quiz Champions", "Best Academic Performance", "Science Fair Winners"],
      icon: "💎"
    },
    {
      name: "Emerald House",
      color: "from-green-500 to-green-700",
      motto: "Growth Through Unity",
      captain: "Vikram Sharma, Grade XI",
      achievements: ["Sports Championship", "Environmental Award", "Community Service Leaders"],
      icon: "🌿"
    },
    {
      name: "Ruby House",
      color: "from-red-500 to-red-700",
      motto: "Courage Through Action",
      captain: "Ananya Gupta, Grade XII",
      achievements: ["Cultural Fest Winners", "Drama Competition", "Leadership Excellence"],
      icon: "❤️"
    },
    {
      name: "Topaz House",
      color: "from-yellow-500 to-yellow-700",
      motto: "Excellence Through Innovation",
      captain: "Rohan Mehta, Grade XI",
      achievements: ["Innovation Award", "Tech Fest Champions", "Debate Competition"],
      icon: "⭐"
    }
  ];

  const competitions = [
    {
      name: "Annual Science Fair",
      category: "academics",
      image: "./StudentPulse/StudentImg10.jpeg",
      description: "Showcasing innovative projects and scientific discoveries"
    },
    {
      name: "Inter-House Sports Meet",
      category: "sports",
      image: "./StudentPulse/StudentImg11.jpeg",
      description: "Athletic excellence and sportsmanship competition"
    },
    {
      name: "Cultural Extravaganza",
      category: "cultural",
      image: "./StudentPulse/StudentImg12.jpeg",
      description: "Celebrating diversity through music, dance, and drama"
    },
    {
      name: "Tech Innovation Challenge",
      category: "technology",
      image: "./StudentPulse/StudentImg13.jpeg",
      description: "Coding, robotics, and digital innovation showcase"
    }
  ];

  const culturalHighlights = [
    {
      title: "Annual Day Celebration",
      image: "./StudentPulse/StudentImg14.jpeg",
      description: "A spectacular showcase of student talents"
    },
    {
      title: "International Food Festival",
      image: "./StudentPulse/StudentImg15.jpeg",
      description: "Celebrating global cultures through cuisine"
    },
    {
      title: "Music Concert Series",
      image: "./StudentPulse/StudentImg16.jpeg",
      description: "Student orchestras and individual performances"
    }
  ];

  const filteredCompetitions = activeFilter === 'all' 
    ? competitions 
    : competitions.filter(comp => comp.category === activeFilter);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % culturalHighlights.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + culturalHighlights.length) % culturalHighlights.length);
  };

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
            Student Pulse
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={`text-xl ${currentTheme.text} opacity-80 max-w-3xl mx-auto`}
          >
            The heartbeat of our school - where student voices, creativity, and achievements come alive
          </motion.p>
        </div>
      </section>

      {/* Student-Run Blogs Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Student Chronicles
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateY: -90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ rotateY: 10, scale: 1.02 }}
                className={`${currentTheme.card} rounded-3xl overflow-hidden border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-medium mb-2">
                      {post.category.toUpperCase()}
                    </span>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2"
                  >
                    <PencilSquareIcon className="w-5 h-5 text-white" />
                  </motion.div>
                </div>
                
                <div className="p-6">
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-3 line-clamp-2`}>
                    {post.title}
                  </h3>
                  <p className={`${currentTheme.text} opacity-75 mb-4 line-clamp-3`}>
                    {post.excerpt}
                  </p>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className={`font-medium ${currentTheme.text} text-sm`}>{post.author}</p>
                      <p className={`${currentTheme.text} opacity-60 text-xs`}>{post.date}</p>
                    </div>
                    <span className={`${currentTheme.text} opacity-60 text-xs`}>{post.readTime}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Life at Golden Grove - Scrollable Day */}
      <section className={`py-20 ${currentTheme.card} border-y ${currentTheme.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            A Day in the Life at Golden Grove
          </motion.h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className={`absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b ${currentTheme.accent}`}></div>
            
            <div className="space-y-12">
              {dayInLife.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className={`${currentTheme.card} rounded-2xl p-6 border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300`}
                    >
                      <div className={`text-3xl font-bold bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent mb-2`}>
                        {activity.time}
                      </div>
                      <h3 className={`text-xl font-bold ${currentTheme.text} mb-3`}>
                        {activity.activity}
                      </h3>
                      <p className={`${currentTheme.text} opacity-75`}>
                        {activity.description}
                      </p>
                    </motion.div>
                  </div>
                  
                  <div className={`w-2/12 flex justify-center relative z-10`}>
                    <motion.img
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      src={activity.image}
                      alt={activity.activity}
                      className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  </div>
                  
                  <div className="w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Houses & Council - Badge Layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            House System & Student Council
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {houses.map((house, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05, rotateY: 15 }}
                className={`bg-gradient-to-br ${house.color} rounded-3xl p-8 text-white shadow-2xl hover:shadow-3xl transition-all duration-500`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">{house.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{house.name}</h3>
                  <p className="italic opacity-90">{house.motto}</p>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-bold mb-2">House Captain</h4>
                  <p className="opacity-90">{house.captain}</p>
                </div>
                
                <div>
                  <h4 className="font-bold mb-3">Recent Achievements</h4>
                  <div className="space-y-2">
                    {house.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex items-center">
                        <TrophyIcon className="w-4 h-4 mr-2 opacity-80" />
                        <span className="text-sm opacity-90">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitions & Fests Gallery */}
      <section className={`py-20 ${currentTheme.card} border-y ${currentTheme.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Competitions & Festivals
          </motion.h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center mb-12 gap-4">
            {['all', 'academics', 'sports', 'cultural', 'technology'].map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full font-semibold capitalize transition-all duration-300 ${
                  activeFilter === filter
                    ? `bg-gradient-to-r ${currentTheme.accent} text-white shadow-lg`
                    : `${currentTheme.text} hover:bg-white/10`
                }`}
              >
                {filter === 'all' ? 'All Events' : filter}
              </motion.button>
            ))}
          </div>

          {/* Competition Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredCompetitions.map((competition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className={`${currentTheme.card} rounded-2xl overflow-hidden border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer`}
              >
                <div className="relative">
                  <img
                    src={competition.image}
                    alt={competition.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                
                <div className="p-4">
                  <h3 className={`text-lg font-bold ${currentTheme.text} mb-2`}>
                    {competition.name}
                  </h3>
                  <p className={`${currentTheme.text} opacity-75 text-sm`}>
                    {competition.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Highlights Carousel */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Cultural Highlights
          </motion.h2>

          <div className="relative max-w-4xl mx-auto">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className={`${currentTheme.card} rounded-3xl overflow-hidden border ${currentTheme.border} shadow-2xl`}
            >
              <div className="relative">
                <img
                  src={culturalHighlights[currentSlide].image}
                  alt={culturalHighlights[currentSlide].title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl font-bold mb-4">
                    {culturalHighlights[currentSlide].title}
                  </h3>
                  <p className="text-lg opacity-90">
                    {culturalHighlights[currentSlide].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${currentTheme.card} rounded-full p-3 border ${currentTheme.border} shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              <ChevronLeftIcon className={`w-6 h-6 ${currentTheme.text}`} />
            </button>
            
            <button
              onClick={nextSlide}
              className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${currentTheme.card} rounded-full p-3 border ${currentTheme.border} shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              <ChevronRightIcon className={`w-6 h-6 ${currentTheme.text}`} />
            </button>

            {/* Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {culturalHighlights.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? `bg-gradient-to-r ${currentTheme.accent}` 
                      : `${currentTheme.text} opacity-30`
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-indigo-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            Join Our Vibrant Community
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl opacity-90 mb-12"
          >
            Become part of a community where every student's voice matters and talents shine
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-purple-900 rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              Share Your Story
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-white text-white rounded-full text-lg font-bold hover:bg-white hover:text-purple-900 transition-all duration-300"
            >
              Join a Club
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentPulse;