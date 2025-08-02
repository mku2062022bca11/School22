import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import {
  ChartPieIcon,
  UserGroupIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";

const WhoWeAre = () => {
  const { currentTheme } = useTheme();
  const [activeLeader, setActiveLeader] = useState(0);
  const [counters, setCounters] = useState({
    students: 0,
    teachers: 0,
    awards: 0,
    years: 0,
  });

  const leaders = [
    {
      name: "Dr. Sunita Agarwal",
      role: "Principal & Chief Academic Officer",
      image: "./Whoweare/WhoweareImg1.jpeg",
      quote: "Education is not preparation for life; education is life itself.",
      bio: "With 25+ years in progressive education, Dr. Agarwal has pioneered innovative teaching methodologies.",
    },
    {
      name: "Mr. Vikram Singh",
      role: "Founder & Chairman",
      image: "./Whoweare/WhoweareImg2.jpeg",
      quote: "We don't just teach subjects; we nurture future world leaders.",
      bio: "A visionary entrepreneur who founded Golden Grove with the mission to revolutionize Indian education.",
    },
    {
      name: "Prof. Meera Krishnan",
      role: "Director of Innovation",
      image: "./Whoweare/WhoweareImg3.jpeg ",
      quote:
        "Technology is the bridge between traditional wisdom and future possibilities.",
      bio: "Former IIT professor specializing in educational technology and curriculum design.",
    },
  ];

  const achievements = [
    { label: "Students", value: 2500, suffix: "+" },
    { label: "Expert Teachers", value: 150, suffix: "+" },
    { label: "National Awards", value: 50, suffix: "+" },
    { label: "Years of Excellence", value: 15, suffix: "" },
  ];

  const visionMission = [
    {
      title: "Vision",
      description:
        "To create global citizens who think critically, act responsibly, and lead with compassion in an interconnected world.",
      icon: "🌟",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Mission",
      description:
        "Providing world-class education that combines academic excellence with character development, preparing students for the challenges of tomorrow.",
      icon: "🎯",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Core Values",
      description:
        "Integrity, Innovation, Inclusivity, and Impact - the four pillars that guide every decision and interaction at OB365 School.",
      icon: "💎",
      color: "from-green-500 to-teal-500",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCounters((prev) => ({
        students: Math.min(prev.students + 50, 2500),
        teachers: Math.min(prev.teachers + 3, 150),
        awards: Math.min(prev.awards + 1, 50),
        years: Math.min(prev.years + 1, 15),
      }));
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="absolute inset-0 opacity-10">
          <img
            src="./Whoweare/WhoweareImg4.jpeg"
            alt="Heritage"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h1
              className={`text-6xl md:text-7xl font-bold ${currentTheme.primaryDark} mb-6`}
            >
              Who We Are
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A legacy of educational excellence, innovation, and transformation
              that spans over a decade
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3D Animated History Scroll */}
      <section className="py-20 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.primaryDark} mb-16 text-center`}
          >
            Our Journey Through Time
          </motion.h2>

          <div className="relative">
            {/* Timeline Line */}
            <div
              className={`absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b ${currentTheme.gradient}`}
            ></div>

            {[
              {
                year: "2009",
                title: "Foundation",
                desc: "OB365 School was founded with a vision to revolutionize education",
              },
              {
                year: "2012",
                title: "CBSE Affiliation",
                desc: "Achieved official CBSE affiliation and expanded to senior secondary level",
              },
              {
                year: "2016",
                title: "Tech Integration",
                desc: "Became one of India's first fully digitized schools with smart classrooms",
              },
              {
                year: "2020",
                title: "Global Recognition",
                desc: "Received UNESCO recognition for innovative teaching methodologies",
              },
              {
                year: "2024",
                title: "AI-Powered Learning",
                desc: "Launched India's first AI-integrated personalized learning system",
              },
            ].map((milestone, index) => {
              // Use valid Pexels image IDs
              const imageIds = [
                "1181519", // Foundation
                "159711", // CBSE Affiliation
                "1181472", // Tech Integration
                "1181424", // Global Recognition
                "1454360", // AI-Powered Learning
              ];
              const imageId = imageIds[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  className={`relative flex items-center mb-16 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                    }`}
                  >
                    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-2xl">
                      <div className="mb-4">
                        <img
                          src={`https://images.p exels.com/photos/${imageId}/pexels-photo-${imageId}.jpeg?auto=compress&cs=tinysrgb&w=400`}
                          alt={milestone.title}
                          className="w-full h-32 object-cover rounded-lg"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      </div>
                      <span
                        className={`text-6xl font-bold bg-gradient-to-r ${currentTheme.gradient} bg-clip-text text-transparent`}
                      >
                        {milestone.year}
                      </span>
                      <h3
                        className={`text-2xl font-bold ${currentTheme.primaryDark} mb-4`}
                      >
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">{milestone.desc}</p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r ${currentTheme.gradient} rounded-full border-4 border-white shadow-lg`}
                  ></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Vision, Mission, Values */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.primaryDark} text-center mb-16`}
          >
            Our Foundation
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visionMission.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className={`relative p-8 rounded-3xl bg-gradient-to-br ${item.color} text-white shadow-2xl hover:shadow-3xl transition-all duration-300`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0 opacity-20 rounded-3xl overflow-hidden">
                  <img
                    src={`https://images. exels.com/photos/${
                      index === 0
                        ? "1181424"
                        : index === 1
                        ? "159740"
                        : "1181472"
                    }/pexels-photo-${
                      index === 0
                        ? "1181424"
                        : index === 1
                        ? "159740"
                        : "1181472"
                    }.jpeg?auto=compress&cs=tinysrgb&w=600`}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-8xl mb-6 text-center opacity-80">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-6 text-center">
                  {item.title}
                </h3>
                <p className="text-center opacity-90 leading-relaxed">
                  {item.description}
                </p>

                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="w-full h-full"
                  >
                    <ChartPieIcon className="w-full h-full" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Leadership Spotlight Carousel */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.primaryDark} text-center mb-16`}
          >
            Leadership Excellence
          </motion.h2>

          <div className="relative">
            <div className="flex justify-center mb-8">
              {leaders.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveLeader(index)}
                  className={`mx-2 w-4 h-4 rounded-full transition-all duration-300 ${
                    index === activeLeader
                      ? `bg-gradient-to-r ${currentTheme.gradient}`
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <motion.div
              key={activeLeader}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-3xl p-12 border border-gray-200 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    src={leaders[activeLeader].image}
                    alt={leaders[activeLeader].name}
                    className="w-64 h-64 rounded-full object-cover mx-auto lg:mx-0 shadow-2xl border-4 border-white"
                  />
                </div>

                <div>
                  <blockquote
                    className={`text-2xl md:text-3xl ${currentTheme.primaryDark} italic mb-8`}
                  >
                    "{leaders[activeLeader].quote}"
                  </blockquote>
                  <div className="text-gray-700 mb-6">
                    <h3 className="text-2xl font-bold">
                      {leaders[activeLeader].name}
                    </h3>
                    <p className="text-gray-600 text-lg">
                      {leaders[activeLeader].role}
                    </p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {leaders[activeLeader].bio}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Achievement Stats with Animated Counters */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="./Whoweare/WhoweareImg5.jpeg"
            alt="Achievement"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center mb-16"
          >
            Excellence in Numbers
          </motion.h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="text-center"
              >
                <div className="mb-4">
                  <TrophyIcon className="w-16 h-16 mx-auto opacity-80" />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.3, duration: 1 }}
                  className="text-5xl md:text-6xl font-bold mb-2"
                >
                  {Object.values(counters)[index]}
                  {stat.suffix}
                </motion.div>
                <p className="text-xl opacity-80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Founder's Quote Wall */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <img
                src="./Whoweare/WhoweareImg6.jpeg"
                alt="School Heritage"
                className="rounded-3xl shadow-2xl w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="bg-white rounded-3xl p-12 border border-gray-200 shadow-2xl"
            >
              <blockquote
                className={`text-3xl md:text-4xl ${currentTheme.primaryDark} italic mb-8 leading-relaxed`}
              >
                "Education is the most powerful weapon which you can use to
                change the world. At Golden Grove, we don't just teach; we
                transform lives."
              </blockquote>
              <div className="text-gray-700">
                <p className="text-xl font-bold">- Founding Philosophy</p>
                <p className="text-gray-600">OB365 School</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhoWeAre;
