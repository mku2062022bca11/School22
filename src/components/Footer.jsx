import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { theme, setTheme, themes, currentTheme } = useTheme();

  const themeButtons = [
    { key: "green", emoji: "🟢", label: "Green" },
    { key: "blue", emoji: "🔵", label: "Blue" },
    { key: "purple", emoji: "🟣", label: "Purple" },
    { key: "red", emoji: "🔴", label: "Red" },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${currentTheme.primaryDark}`}>
              OB365 School
            </h3>
            <p className="text-sm text-gray-600">
              Shaping future leaders through innovative education and technology
              integration.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className={`font-semibold ${currentTheme.primaryDark}`}>
              Quick Links
            </h4>
            <div className="space-y-2">
              {[
                "Admissions",
                "Academic Calendar",
                "Fee Structure",
                "Contact",
              ].map((item) => (
                <a
                  key={item}
                  href="#"
                  className={`block text-sm text-gray-600 ${currentTheme.primary} hover:${currentTheme.primary} transition-colors`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className={`font-semibold ${currentTheme.primaryDark}`}>
              Contact
            </h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p className={`flex items-center ${currentTheme.primary}`}>
                <span className="mr-2">📧</span> info@goldengrove.edu
              </p>
              <p className={`flex items-center ${currentTheme.primary}`}>
                <span className="mr-2">📞</span> +91 98765 43210
              </p>
              <p className={`flex items-center ${currentTheme.primary}`}>
                <span className="mr-2">📍</span> Sector 15, Gurugram, Haryana
              </p>
            </div>
          </div>

          {/* Awards & Recognition */}
          <div className="space-y-4">
            <h4 className={`font-semibold ${currentTheme.primaryDark}`}>
              Recognition
            </h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>🏆 UNESCO Recognition 2020</p>
              <p>🥇 Best CBSE School Award</p>
              <p>⭐ Excellence in Education</p>
              <p>🌟 Innovation in Teaching</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600 mb-4 md:mb-0">
            © 2024 OB365 School. All rights reserved. | Designed with ❤️ for
            future leaders
          </p>

          {/* Theme Switcher */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 mr-2">Theme:</span>
            {themeButtons.map((btn) => (
              <motion.button
                key={btn.key}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setTheme(btn.key)}
                className={`p-2 rounded-full shadow-md transition-all duration-300 ${
                  theme === btn.key
                    ? `${currentTheme.bgPrimary} ring-2 ring-offset-2 ring-gray-300`
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
                title={btn.label}
              >
                <span className="text-lg">{btn.emoji}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
