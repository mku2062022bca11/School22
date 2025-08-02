import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  UserIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";

const ReachOut = () => {
  const { currentTheme } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [expandedStaff, setExpandedStaff] = useState(null);

  const contactInfo = [
    {
      icon: MapPinIcon,
      title: "Visit Us",
      details: [
        "OB365 School",
        "Sector 15, Gurugram",
        "Haryana - 122001",
        "India",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: PhoneIcon,
      title: "Call Us",
      details: [
        "+91 98765 43210",
        "+91 98765 43211",
        "Toll Free: 1800-123-4567",
      ],
      color: "from-green-500 to-teal-500",
    },
    {
      icon: EnvelopeIcon,
      title: "Email Us",
      details: [
        "info@goldengrove.edu",
        "admissions@goldengrove.edu",
        "principal@goldengrove.edu",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: ClockIcon,
      title: "Office Hours",
      details: [
        "Monday - Friday: 8:00 AM - 5:00 PM",
        "Saturday: 9:00 AM - 2:00 PM",
        "Sunday: Closed",
      ],
      color: "from-orange-500 to-red-500",
    },
  ];

  const staffDirectory = [
    {
      department: "Administration",
      icon: BuildingOfficeIcon,
      color: "from-blue-500 to-blue-700",
      staff: [
        {
          name: "Dr. Sunita Agarwal",
          role: "Principal",
          email: "principal@goldengrove.edu",
          phone: "+91 98765 43210",
        },
        {
          name: "Mr. Vikram Singh",
          role: "Vice Principal",
          email: "viceprincipal@goldengrove.edu",
          phone: "+91 98765 43211",
        },
        {
          name: "Ms. Priya Sharma",
          role: "Admin Officer",
          email: "admin@goldengrove.edu",
          phone: "+91 98765 43212",
        },
      ],
    },
    {
      department: "Academics",
      icon: AcademicCapIcon,
      color: "from-green-500 to-green-700",
      staff: [
        {
          name: "Dr. Rajesh Kumar",
          role: "Academic Coordinator",
          email: "academic@goldengrove.edu",
          phone: "+91 98765 43213",
        },
        {
          name: "Mrs. Meera Patel",
          role: "Senior Teacher (Science)",
          email: "science@goldengrove.edu",
          phone: "+91 98765 43214",
        },
        {
          name: "Mr. Arjun Gupta",
          role: "Head of Mathematics",
          email: "math@goldengrove.edu",
          phone: "+91 98765 43215",
        },
      ],
    },
    {
      department: "Student Affairs",
      icon: UserIcon,
      color: "from-purple-500 to-purple-700",
      staff: [
        {
          name: "Ms. Kavya Reddy",
          role: "Student Counselor",
          email: "counselor@goldengrove.edu",
          phone: "+91 98765 43216",
        },
        {
          name: "Mr. Rohit Sharma",
          role: "Sports Coordinator",
          email: "sports@goldengrove.edu",
          phone: "+91 98765 43217",
        },
        {
          name: "Mrs. Neha Jain",
          role: "Activities Coordinator",
          email: "activities@goldengrove.edu",
          phone: "+91 98765 43218",
        },
      ],
    },
    {
      department: "Support Services",
      icon: TruckIcon,
      color: "from-orange-500 to-orange-700",
      staff: [
        {
          name: "Mr. Deepak Singh",
          role: "Transport Manager",
          email: "transport@goldengrove.edu",
          phone: "+91 98765 43219",
        },
        {
          name: "Ms. Ritu Agrawal",
          role: "Accounts Manager",
          email: "accounts@goldengrove.edu",
          phone: "+91 98765 43220",
        },
        {
          name: "Mr. Suresh Kumar",
          role: "Maintenance Head",
          email: "maintenance@goldengrove.edu",
          phone: "+91 98765 43221",
        },
      ],
    },
  ];

  const transportRoutes = [
    {
      route: "Route A - North Gurugram",
      areas: ["Sector 1-10", "DLF Phase 1-2", "Cyber City"],
      pickupTimes: ["7:15 AM", "7:30 AM", "7:45 AM"],
      color: "from-red-500 to-red-600",
    },
    {
      route: "Route B - South Gurugram",
      areas: ["Sector 25-35", "Golf Course Road", "Sohna Road"],
      pickupTimes: ["7:00 AM", "7:20 AM", "7:40 AM"],
      color: "from-blue-500 to-blue-600",
    },
    {
      route: "Route C - East Gurugram",
      areas: ["Sector 40-50", "IFFCO Chowk", "Huda City Center"],
      pickupTimes: ["7:10 AM", "7:25 AM", "7:35 AM"],
      color: "from-green-500 to-green-600",
    },
    {
      route: "Route D - West Gurugram",
      areas: ["Sector 15-25", "MG Road", "Galleria Market"],
      pickupTimes: ["7:20 AM", "7:35 AM", "7:50 AM"],
      color: "from-purple-500 to-purple-600",
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: "📘",
      url: "#",
      hoverColor: "hover:text-blue-600",
    },
    {
      name: "Instagram",
      icon: "📷",
      url: "#",
      hoverColor: "hover:text-pink-600",
    },
    {
      name: "Twitter",
      icon: "🐦",
      url: "#",
      hoverColor: "hover:text-blue-400",
    },
    {
      name: "LinkedIn",
      icon: "💼",
      url: "#",
      hoverColor: "hover:text-blue-800",
    },
    { name: "YouTube", icon: "📺", url: "#", hoverColor: "hover:text-red-600" },
    {
      name: "WhatsApp",
      icon: "💬",
      url: "#",
      hoverColor: "hover:text-green-600",
    },
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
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
            Reach Out
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={`text-xl ${currentTheme.text} opacity-80 max-w-3xl mx-auto`}
          >
            Connect with us - We're here to support your educational journey
            every step of the way
          </motion.p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Get In Touch
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className={`${currentTheme.card} rounded-3xl p-8 border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300 text-center`}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${info.color} flex items-center justify-center mb-6 mx-auto`}
                >
                  <info.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className={`text-xl font-bold ${currentTheme.text} mb-6`}>
                  {info.title}
                </h3>

                <div className="space-y-3">
                  {info.details.map((detail, detailIndex) => (
                    <p
                      key={detailIndex}
                      className={`${currentTheme.text} opacity-75`}
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Layout: Contact Form + Map */}
      <section
        className={`py-20 ${currentTheme.card} border-y ${currentTheme.border}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h3 className={`text-3xl font-bold ${currentTheme.text} mb-8`}>
                Send Us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className={`block text-sm font-medium ${currentTheme.text} mb-2`}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${currentTheme.border} ${currentTheme.card} ${currentTheme.text} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label
                      className={`block text-sm font-medium ${currentTheme.text} mb-2`}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${currentTheme.border} ${currentTheme.card} ${currentTheme.text} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className={`block text-sm font-medium ${currentTheme.text} mb-2`}
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border ${currentTheme.border} ${currentTheme.card} ${currentTheme.text} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label
                      className={`block text-sm font-medium ${currentTheme.text} mb-2`}
                    >
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${currentTheme.border} ${currentTheme.card} ${currentTheme.text} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                    >
                      <option value="">Select a subject</option>
                      <option value="admission">Admission Inquiry</option>
                      <option value="academic">Academic Information</option>
                      <option value="transport">Transport Services</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    className={`block text-sm font-medium ${currentTheme.text} mb-2`}
                  >
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className={`w-full px-4 py-3 rounded-lg border ${currentTheme.border} ${currentTheme.card} ${currentTheme.text} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none`}
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-4 bg-gradient-to-r ${currentTheme.accent} text-white rounded-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300`}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* School Map */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h3 className={`text-3xl font-bold ${currentTheme.text} mb-8`}>
                Find Us Here
              </h3>

              <div className="rounded-2xl overflow-hidden shadow-2xl mb-8">
                <div className="aspect-video bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPinIcon className="w-16 h-16 mx-auto mb-4" />
                    <h4 className="text-2xl font-bold mb-2">Interactive Map</h4>
                    <p className="opacity-90">OB365 School Campus</p>
                    <p className="opacity-75 text-sm mt-2">
                      Click to open in Google Maps
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`${currentTheme.card} rounded-2xl p-6 border ${currentTheme.border} shadow-xl`}
              >
                <h4 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                  Campus Address
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <MapPinIcon
                      className={`w-5 h-5 ${currentTheme.text} opacity-60 mr-3 mt-1`}
                    />
                    <div>
                      <p className={`${currentTheme.text} font-medium`}>
                        OB365 School
                      </p>
                      <p className={`${currentTheme.text} opacity-75`}>
                        Sector 15, Gurugram
                      </p>
                      <p className={`${currentTheme.text} opacity-75`}>
                        Haryana - 122001, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <PhoneIcon
                      className={`w-5 h-5 ${currentTheme.text} opacity-60 mr-3`}
                    />
                    <p className={`${currentTheme.text} opacity-75`}>
                      +91 98765 43210
                    </p>
                  </div>

                  <div className="flex items-center">
                    <EnvelopeIcon
                      className={`w-5 h-5 ${currentTheme.text} opacity-60 mr-3`}
                    />
                    <p className={`${currentTheme.text} opacity-75`}>
                      info@goldengrove.edu
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Staff Contact Directory */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Staff Directory
          </motion.h2>

          <div className="space-y-6">
            {staffDirectory.map((department, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className={`${currentTheme.card} rounded-2xl border ${currentTheme.border} shadow-xl overflow-hidden`}
              >
                <button
                  onClick={() =>
                    setExpandedStaff(expandedStaff === index ? null : index)
                  }
                  className={`w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-200`}
                >
                  <div className="flex items-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                      className={`w-12 h-12 rounded-full bg-gradient-to-r ${department.color} flex items-center justify-center mr-4`}
                    >
                      <department.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <h3 className={`text-xl font-bold ${currentTheme.text}`}>
                        {department.department}
                      </h3>
                      <p className={`${currentTheme.text} opacity-60 text-sm`}>
                        {department.staff.length} staff members
                      </p>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: expandedStaff === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDownIcon
                      className={`w-6 h-6 ${currentTheme.text} opacity-60`}
                    />
                  </motion.div>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: expandedStaff === index ? "auto" : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {department.staff.map((member, memberIndex) => (
                        <motion.div
                          key={memberIndex}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: memberIndex * 0.1,
                            duration: 0.3,
                          }}
                          className={`p-4 rounded-lg bg-gradient-to-r ${department.color} bg-opacity-10 border border-current border-opacity-20`}
                        >
                          <h4 className={`font-bold ${currentTheme.text} mb-1`}>
                            {member.name}
                          </h4>
                          <p
                            className={`${currentTheme.text} opacity-75 text-sm mb-3`}
                          >
                            {member.role}
                          </p>
                          <div className="space-y-1">
                            <div className="flex items-center text-xs">
                              <EnvelopeIcon
                                className={`w-3 h-3 ${currentTheme.text} opacity-60 mr-2`}
                              />
                              <span
                                className={`${currentTheme.text} opacity-75`}
                              >
                                {member.email}
                              </span>
                            </div>
                            <div className="flex items-center text-xs">
                              <PhoneIcon
                                className={`w-3 h-3 ${currentTheme.text} opacity-60 mr-2`}
                              />
                              <span
                                className={`${currentTheme.text} opacity-75`}
                              >
                                {member.phone}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transport Routes Map */}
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
            Transport Routes & Timings
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {transportRoutes.map((route, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
                className={`bg-gradient-to-br ${route.color} rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300`}
              >
                <div className="flex items-center mb-6">
                  <TruckIcon className="w-8 h-8 mr-3" />
                  <h3 className="text-2xl font-bold">{route.route}</h3>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3 opacity-90">
                    Coverage Areas:
                  </h4>
                  <div className="space-y-2">
                    {route.areas.map((area, areaIndex) => (
                      <div key={areaIndex} className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-white opacity-80 mr-3"></div>
                        <span className="opacity-90">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 opacity-90">
                    Pickup Times:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {route.pickupTimes.map((time, timeIndex) => (
                      <span
                        key={timeIndex}
                        className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Helpline Hours */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} mb-16`}
          >
            Parent Helpline
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className={`${currentTheme.card} rounded-3xl p-12 border ${currentTheme.border} shadow-2xl`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="text-center">
                <PhoneIcon
                  className={`w-16 h-16 ${currentTheme.text} opacity-60 mx-auto mb-4`}
                />
                <h3 className={`text-2xl font-bold ${currentTheme.text} mb-2`}>
                  Emergency Helpline
                </h3>
                <p
                  className={`text-3xl font-bold bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent`}
                >
                  +91 98765 43210
                </p>
              </div>

              <div className="text-center">
                <ClockIcon
                  className={`w-16 h-16 ${currentTheme.text} opacity-60 mx-auto mb-4`}
                />
                <h3 className={`text-2xl font-bold ${currentTheme.text} mb-4`}>
                  Available Hours
                </h3>
                <div className={`${currentTheme.text} opacity-80 space-y-2`}>
                  <p>Monday - Friday: 24/7</p>
                  <p>Saturday: 8:00 AM - 8:00 PM</p>
                  <p>Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="text-center">
                <EnvelopeIcon
                  className={`w-16 h-16 ${currentTheme.text} opacity-60 mx-auto mb-4`}
                />
                <h3 className={`text-2xl font-bold ${currentTheme.text} mb-2`}>
                  Quick Email
                </h3>
                <p className={`text-lg ${currentTheme.text} opacity-80`}>
                  emergency@goldengrove.edu
                </p>
                <p className={`text-sm ${currentTheme.text} opacity-60 mt-2`}>
                  Response within 30 minutes
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Media Links */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-indigo-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold mb-8"
          >
            Connect With Us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl opacity-90 mb-12"
          >
            Follow us on social media for the latest updates, events, and
            celebrations
          </motion.p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className={`flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-md rounded-full ${social.hoverColor} transition-all duration-300`}
              >
                <span className="text-2xl">{social.icon}</span>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center"
          >
            <p className="opacity-80 mb-4">
              Have questions? We're here to help!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-purple-900 rounded-full font-semibold hover:shadow-2xl transition-all duration-300"
            >
              Start a Conversation
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ReachOut;
