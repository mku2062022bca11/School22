import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { 
  PhotoIcon, 
  FunnelIcon, 
  XMarkIcon,
  PlayIcon,
  DocumentTextIcon,
  PaintBrushIcon,
  MusicalNoteIcon 
} from '@heroicons/react/24/outline';

const Snapshots = () => {
  const { currentTheme } = useTheme();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentNewsletter, setCurrentNewsletter] = useState(0);

  const mediaGallery = [
    {
      id: 1,
      title: "Annual Sports Day Championship",
      category: "sports",
      image: "./Snapshots/SnapshotImg1.jpeg",
      date: "March 2024",
      description: "Students competing in various athletic events showcasing sportsmanship and excellence"
    },
    {
      id: 2,
      title: "Science Fair Innovation Showcase",
      category: "academic",
      image: "./Snapshots/SnapshotImg2.jpeg",
      date: "February 2024",
      description: "Young scientists presenting their groundbreaking projects and research"
    },
    {
      id: 3,
      title: "Cultural Festival Celebration",
      category: "cultural",
      image: "./Snapshots/SnapshotImg3.jpeg",
      date: "March 2024",
      description: "Students performing traditional dances and music from around the world"
    },
    {
      id: 4,
      title: "Graduation Ceremony 2024",
      category: "events",
      image: "./Snapshots/SnapshotImg4.jpeg",
      date: "March 2024",
      description: "Celebrating the achievements of our graduating class"
    },
    {
      id: 5,
      title: "Inter-House Quiz Competition",
      category: "academic",
      image: "./Snapshots/SnapshotImg5.jpeg",
      date: "February 2024",
      description: "Brilliant minds competing in the ultimate test of knowledge"
    },
    {
      id: 6,
      title: "Environmental Awareness Campaign",
      category: "community",
      image: "./Snapshots/SnapshotImg6.jpeg",
      date: "January 2024",
      description: "Students leading the charge for environmental conservation"
    },
    {
      id: 7,
      title: "Art Exhibition Opening",
      category: "cultural",
      image: "./Snapshots/SnapshotImg7.jpeg",
      date: "February 2024",
      description: "Showcasing incredible artistic talents of our creative students"
    },
    {
      id: 8,
      title: "Basketball Championship Final",
      category: "sports",
      image: "./Snapshots/SnapshotImg8.jpeg",
      date: "March 2024",
      description: "Thrilling final match of the inter-school basketball tournament"
    }
  ];

  const newsletters = [
    {
      title: "Golden Grove Gazette - March 2024",
      cover: "./Snapshots/SnapshotImg9.jpeg",
      highlights: ["Academic Excellence Awards", "New STEM Lab Opening", "Student Leadership Program"],
      pages: 12
    },
    {
      title: "Golden Grove Gazette - February 2024",
      cover: "./Snapshots/SnapshotImg10.jpeg",
      highlights: ["Science Fair Winners", "Cultural Week Celebrations", "Parent-Teacher Conference"],
      pages: 10
    },
    {
      title: "Golden Grove Gazette - January 2024",
      cover: "./Snapshots/SnapshotImg11.jpeg",
      highlights: ["New Year Resolutions", "Winter Sports Results", "Alumni Success Stories"],
      pages: 8
    }
  ];

  const youtubePlaylist = [
    {
      title: "Annual Day 2024 - Grand Finale",
      thumbnail: "./Snapshots/SnapshotImg12.jpeg",
      duration: "45:32",
      views: "12.5K"
    },
    {
      title: "Science Fair Documentary",
      thumbnail: "./Snapshots/SnapshotImg13.jpeg",
      duration: "28:15",
      views: "8.2K"
    },
    {
      title: "Sports Day Highlights 2024",
      thumbnail: "./Snapshots/SnapshotImg14.jpeg",
      duration: "22:48",
      views: "15.7K"
    },
    {
      title: "Student Council Election Speeches",
      thumbnail: "./Snapshots/SnapshotImg15.jpeg",
      duration: "31:20",
      views: "6.9K"
    }
  ];

  const artProjects = [
    {
      title: "Abstract Expressions",
      artist: "Ananya Sharma, Grade XI",
      category: "Painting",
      image: "./Snapshots/SnapshotImg16.jpeg",
      description: "A vibrant exploration of emotions through color and form"
    },
    {
      title: "Sustainable Future",
      artist: "Rohan Patel, Grade X",
      category: "Digital Art",
      image: "./Snapshots/SnapshotImg17.jpeg",
      description: "Environmental awareness through digital creativity"
    },
    {
      title: "Cultural Heritage",
      artist: "Priya Gupta, Grade XII",
      category: "Mixed Media",
      image: "./Snapshots/SnapshotImg18.jpeg",
      description: "Celebrating our rich cultural traditions and values"
    },
    {
      title: "Innovation Lab Model",
      artist: "Science Club, Grade IX-XII",
      category: "3D Model",
      image: "./Snapshots/SnapshotImg19.jpeg",
      description: "Collaborative project showcasing future learning spaces"
    }
  ];

  const filterCategories = [
    { key: 'all', label: 'All Events', icon: PhotoIcon },
    { key: 'academic', label: 'Academic', icon: DocumentTextIcon },
    { key: 'sports', label: 'Sports', icon: PhotoIcon },
    { key: 'cultural', label: 'Cultural', icon: MusicalNoteIcon },
    { key: 'events', label: 'Events', icon: PhotoIcon },
    { key: 'community', label: 'Community', icon: PhotoIcon }
  ];

  const filteredMedia = activeFilter === 'all' 
    ? mediaGallery 
    : mediaGallery.filter(item => item.category === activeFilter);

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
            Snapshots
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={`text-xl ${currentTheme.text} opacity-80 max-w-3xl mx-auto`}
          >
            Capturing moments that matter - A visual journey through our vibrant school life
          </motion.p>
        </div>
      </section>

      {/* Media Gallery with Filter */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Event Gallery
          </motion.h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center mb-12 gap-4">
            {filterCategories.map((category) => (
              <motion.button
                key={category.key}
                onClick={() => setActiveFilter(category.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeFilter === category.key
                    ? `bg-gradient-to-r ${currentTheme.accent} text-white shadow-lg`
                    : `${currentTheme.text} hover:bg-white/10`
                }`}
              >
                <category.icon className="w-5 h-5 mr-2" />
                {category.label}
              </motion.button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMedia.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(item)}
                className={`${currentTheme.card} rounded-2xl overflow-hidden border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer`}
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-bold text-sm mb-1 line-clamp-2">{item.title}</h3>
                    <p className="text-xs opacity-90">{item.date}</p>
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium bg-black/50 text-white backdrop-blur-sm`}>
                      {item.category.toUpperCase()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Gallery Zoom */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className={`${currentTheme.card} rounded-3xl p-6 border ${currentTheme.border} max-w-4xl w-full max-h-[90vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-2xl font-bold ${currentTheme.text}`}>
                {selectedImage.title}
              </h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedImage(null)}
                className={`p-2 rounded-full hover:bg-white/10 ${currentTheme.text}`}
              >
                <XMarkIcon className="w-6 h-6" />
              </motion.button>
            </div>
            
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-80 object-cover rounded-2xl mb-6"
            />
            
            <div className="flex items-center justify-between mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                selectedImage.category === 'academic'
                  ? 'bg-blue-100 text-blue-800'
                  : selectedImage.category === 'sports'
                  ? 'bg-green-100 text-green-800'
                  : selectedImage.category === 'cultural'
                  ? 'bg-purple-100 text-purple-800'
                  : selectedImage.category === 'events'
                  ? 'bg-orange-100 text-orange-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {selectedImage.category.toUpperCase()}
              </span>
              <span className={`${currentTheme.text} opacity-60`}>
                {selectedImage.date}
              </span>
            </div>
            
            <p className={`${currentTheme.text} opacity-80 leading-relaxed`}>
              {selectedImage.description}
            </p>
          </motion.div>
        </motion.div>
      )}

      {/* School Newsletter Flipbooks */}
      <section className={`py-20 ${currentTheme.card} border-y ${currentTheme.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            School Newsletter
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {newsletters.map((newsletter, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className={`${currentTheme.card} rounded-3xl p-6 border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer`}
              >
                <div className="relative mb-6">
                  <img
                    src={newsletter.cover}
                    alt={newsletter.title}
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2">
                    <DocumentTextIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/50 backdrop-blur-md rounded-lg p-3 text-white">
                      <p className="text-sm font-medium">{newsletter.pages} Pages</p>
                    </div>
                  </div>
                </div>
                
                <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                  {newsletter.title}
                </h3>
                
                <div className="space-y-2 mb-6">
                  <h4 className={`font-semibold ${currentTheme.text} opacity-80`}>
                    This Issue Highlights:
                  </h4>
                  {newsletter.highlights.map((highlight, hlIndex) => (
                    <div key={hlIndex} className="flex items-center">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${currentTheme.accent} mr-3`}></div>
                      <span className={`${currentTheme.text} opacity-75 text-sm`}>{highlight}</span>
                    </div>
                  ))}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 bg-gradient-to-r ${currentTheme.accent} text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300`}
                >
                  Read Newsletter
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Playlist Carousel */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Video Highlights
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {youtubePlaylist.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className={`${currentTheme.card} rounded-2xl overflow-hidden border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer`}
              >
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="bg-white/20 backdrop-blur-md rounded-full p-3"
                    >
                      <PlayIcon className="w-8 h-8 text-white ml-1" />
                    </motion.div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm rounded px-2 py-1">
                    <span className="text-white text-xs font-medium">{video.duration}</span>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className={`font-bold ${currentTheme.text} mb-2 text-sm line-clamp-2`}>
                    {video.title}
                  </h3>
                  <p className={`${currentTheme.text} opacity-60 text-xs`}>
                    {video.views} views
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Art & Project Wall */}
      <section className={`py-20 ${currentTheme.card} border-y ${currentTheme.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl font-bold ${currentTheme.text} text-center mb-16`}
          >
            Student Art & Projects
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {artProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
                className={`${currentTheme.card} rounded-3xl overflow-hidden border ${currentTheme.border} shadow-xl hover:shadow-2xl transition-all duration-300`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <div className="bg-white/20 backdrop-blur-md rounded-full p-2">
                        <PaintBrushIcon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col justify-center">
                    <div className="mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.category === 'Painting'
                          ? 'bg-red-100 text-red-800'
                          : project.category === 'Digital Art'
                          ? 'bg-blue-100 text-blue-800'
                          : project.category === 'Mixed Media'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {project.category}
                      </span>
                    </div>
                    
                    <h3 className={`text-2xl font-bold ${currentTheme.text} mb-3`}>
                      {project.title}
                    </h3>
                    
                    <p className={`font-medium ${currentTheme.text} opacity-80 mb-4`}>
                      By {project.artist}
                    </p>
                    
                    <p className={`${currentTheme.text} opacity-75 leading-relaxed`}>
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-indigo-900 to-purple-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            Share Your Golden Grove Moments
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl opacity-90 mb-12"
          >
            Have amazing photos or projects to share? We'd love to feature your memories in our gallery
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-purple-900 rounded-full text-lg font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              Submit Your Photos
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-white text-white rounded-full text-lg font-bold hover:bg-white hover:text-purple-900 transition-all duration-300"
            >
              View Alumni Gallery
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Snapshots;