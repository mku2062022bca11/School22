import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import {
  BuildingLibraryIcon,
  BeakerIcon,
  TrophyIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

const Campus = () => {
  const { currentTheme } = useTheme();
  const [activeFacility, setActiveFacility] = useState(0);
  const [viewMode, setViewMode] = useState("overview");

  const facilities = [
    {
      name: "Digital Learning Centers",
      description:
        "State-of-the-art computer labs with latest technology and AI-powered learning tools",
      image: "./Campus/CampusImg1.jpeg",
      features: [
        "300+ Computers",
        "AI Learning Platform",
        "Coding Labs",
        "Robotics Center",
      ],
      icon: BuildingLibraryIcon,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Advanced Science Labs",
      description:
        "Fully equipped physics, chemistry, and biology laboratories for hands-on experiments",
      image: "./Campus/CampusImg2.jpeg",
      features: [
        "Modern Equipment",
        "Safety Standards",
        "Research Facilities",
        "Digital Microscopes",
      ],
      icon: BeakerIcon,
      color: "from-green-500 to-teal-500",
    },
    {
      name: "Sports Complex",
      description:
        "World-class sports facilities including indoor and outdoor courts and fields",
      image: "./Campus/CampusImg3.jpeg",
      features: [
        "Olympic Pool",
        "Basketball Courts",
        "Football Ground",
        "Indoor Gymnasium",
      ],
      icon: TrophyIcon,
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Smart Libraries",
      description:
        "Digital and traditional libraries with vast collection and quiet study spaces",
      image: "./Campus/CampusImg4.jpeg",
      features: [
        "50,000+ Books",
        "Digital Resources",
        "Study Pods",
        "Reading Rooms",
      ],
      icon: BuildingLibraryIcon,
      color: "from-purple-500 to-pink-500",
    },
  ];

  const IconComponent = facilities[activeFacility].icon;

  const safetyFeatures = [
    {
      title: "24/7 CCTV Surveillance",
      description:
        "Complete campus monitoring with AI-powered security systems",
      icon: "📹",
    },
    {
      title: "Biometric Access Control",
      description: "Secure entry and exit tracking for all students and staff",
      icon: "👆",
    },
    {
      title: "Medical Emergency Response",
      description: "On-campus medical facility with trained nursing staff",
      icon: "🏥",
    },
    {
      title: "Fire Safety Systems",
      description:
        "Advanced fire detection and suppression systems throughout campus",
      icon: "🚨",
    },
    {
      title: "GPS-Enabled Transport",
      description:
        "Real-time tracking of all school buses with parent app integration",
      icon: "🚌",
    },
    {
      title: "Secure Campus Perimeter",
      description: "Gated campus with professional security personnel",
      icon: "🛡️",
    },
  ];

  const panoramicViews = [
    {
      name: "Main Campus Overview",
      description: "Bird's eye view of our sprawling 15-acre campus",
      image: "./Campus/CampusImg5.jpeg",
    },
    {
      name: "Academic Block",
      description: "Modern classrooms with smart board technology",
      image: "./Campus/CampusImg6.jpeg",
    },
    {
      name: "Sports Arena",
      description: "Championship-grade sports facilities",
      image: "./Campus/CampusImg7.jpeg",
    },
    {
      name: "Garden Campus",
      description: "Eco-friendly green spaces for outdoor learning",
      image: "./Campus/CampusImg8.jpeg",
    },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="./Campus/CampusImg9.jpeg"
            alt="Campus"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className={`text-6xl md:text-7xl font-bold ${currentTheme.textPrimaryDark} mb-6`}
          >
            Our World-Class Campus
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Step into a world where innovation meets inspiration across 15 acres
            of educational excellence
          </motion.p>
        </div>
      </section>

      {/* Panoramic Campus Tour Viewer */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Virtual Campus Tour
          </motion.h2>

          {/* View Mode Selector */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full p-2 border border-gray-200 shadow-lg">
              {["overview", "360°", "aerial"].map((mode) => (
                <motion.button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-2 rounded-full font-medium capitalize transition-all duration-300 ${
                    viewMode === mode
                      ? `${currentTheme.bgPrimary} text-white`
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {mode} View
                </motion.button>
              ))}
            </div>
          </div>

          {/* Panoramic View */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {panoramicViews.map((view, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
                className={`relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 cursor-pointer`}
              >
                <img
                  src={view.image}
                  alt={view.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{view.name}</h3>
                  <p className="opacity-90">{view.description}</p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2"
                >
                  <EyeIcon className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Room Mockups with AR-style Hover */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Smart Learning Environments
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="relative">
                <img
                  src={facilities[activeFacility].image}
                  alt={facilities[activeFacility].name}
                  className="rounded-3xl shadow-2xl w-full h-80 object-cover"
                />
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="absolute top-4 left-4 bg-white/20 backdrop-blur-md rounded-full p-3"
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h3
                className={`text-3xl font-bold ${currentTheme.textPrimaryDark} mb-6`}
              >
                {facilities[activeFacility].name}
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {facilities[activeFacility].description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {facilities[activeFacility].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className={`p-4 rounded-xl bg-gradient-to-r ${facilities[activeFacility].color} text-white font-medium text-center shadow-lg`}
                  >
                    {feature}
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {facilities.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setActiveFacility(index)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      index === activeFacility
                        ? currentTheme.bgPrimary
                        : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Animated Section Reveals */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-16`}
          >
            Campus Facilities at a Glance
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 10,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
                }}
                className="bg-white rounded-3xl p-8 border border-gray-200 shadow-xl hover:shadow-3xl transition-all duration-500"
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${facility.color} flex items-center justify-center mb-6 mx-auto`}
                >
                  <facility.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3
                  className={`text-xl font-bold ${currentTheme.textPrimaryDark} text-center mb-4`}
                >
                  {facility.name}
                </h3>

                <p className="text-gray-600 text-center leading-relaxed">
                  {facility.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* QR Scan Portal Demo */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src=" ./Campus/CampusImg10.jpeg"
            alt="Technology"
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
            Interactive Parent Portal
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h3 className="text-3xl font-bold mb-6">
                Scan & Connect Instantly
              </h3>
              <p className="text-xl opacity-90 mb-8 leading-relaxed">
                Use our innovative QR code system to access real-time
                information about your child's activities, assignments, and
                campus facilities.
              </p>

              <div className="space-y-4">
                {[
                  "Real-time attendance tracking",
                  "Daily activity updates",
                  "Academic progress reports",
                  "Campus facility booking",
                  "Emergency notifications",
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-center"
                  >
                    <div
                      className={`w-3 h-3 rounded-full ${currentTheme.bgPrimary} mr-4`}
                    ></div>
                    <span className="opacity-90">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="inline-block bg-white rounded-3xl p-8 shadow-2xl"
              >
                <QrCodeIcon
                  className={`w-32 h-32 ${currentTheme.textPrimary} mx-auto mb-4`}
                />
                <p
                  className={`${currentTheme.textPrimaryDark} font-bold text-lg`}
                >
                  Scan to Experience
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-6 opacity-75"
              >
                Try our demo QR codes placed throughout the campus
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Safety First Feature Highlights */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.textPrimaryDark} text-center mb-6`}
          >
            Safety First Initiative
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto"
          >
            Your child's safety is our top priority. We've implemented
            comprehensive security measures across every corner of our campus.
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16">
            <img
              src="./Campus/CampusImg11.jpeg"
              alt="Security"
              className="w-full h-20 object-cover rounded-lg shadow-md"
            />
            <img
              src="./Campus/CampusImg12.jpeg"
              alt="Safety"
              className="w-full h-20 object-cover rounded-lg shadow-md"
            />
            <img
              src="./Campus/CampusImg13.jpeg"
              alt="Technology"
              className="w-full h-20 object-cover rounded-lg shadow-md"
            />
            <img
              src="./Campus/CampusImg14.jpeg"
              alt="Medical"
              className="w-full h-20 object-cover rounded-lg shadow-md"
            />
            <img
              src="./Campus/CampusImg15.jpeg"
              alt="Transport"
              className="w-full h-20 object-cover rounded-lg shadow-md"
            />
            <img
              src="./Campus/CampusImg16.jpeg"
              alt="Campus"
              className="w-full h-20 object-cover rounded-lg shadow-md"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {safetyFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-300 text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-6xl mb-6"
                >
                  {feature.icon}
                </motion.div>

                <h3
                  className={`text-xl font-bold ${currentTheme.textPrimaryDark} mb-4`}
                >
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`inline-flex items-center mt-4 px-4 py-2 rounded-full ${currentTheme.bgPrimary} text-white text-sm font-medium`}
                >
                  <ShieldCheckIcon className="w-4 h-4 mr-2" />
                  Verified Safe
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl md:text-5xl font-bold ${currentTheme.textPrimaryDark} mb-8`}
          >
            Experience Our Campus
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-gray-600 mb-12"
          >
            Schedule a personalized campus tour and see why Golden Grove is the
            perfect choice for your child's education
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-10 py-4 ${currentTheme.bgPrimary} text-white rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-all duration-300`}
            >
              Book Campus Tour
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-10 py-4 border-2 border-gray-300 ${currentTheme.textPrimaryDark} rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300`}
            >
              Virtual Tour
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Campus;
