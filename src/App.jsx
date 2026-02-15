import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star, 
  ChefHat, 
  Utensils, 
  Heart,
  Menu,
  X,
  Calendar,
  Users,
  Award,
  Truck,
  User,
  LogOut
} from 'lucide-react';
import './App.css';

// Import components
import AuthModal from './components/AuthModal';
import RatingModal from './components/RatingModal';
import RatingDisplay from './components/RatingDisplay';

// Import food images
import indianFood1 from './assets/BBqkxtGfmuqn.jpg';
import indianFood2 from './assets/gxYGYkP3U2AC.jpeg';
import indianFood3 from './assets/cPrPgyzmukjd.jpg';
import cateringFood1 from './assets/76ULE5yupsAD.jpg';
import cateringFood2 from './assets/85lJxMSkDlGz.jpg';
import cateringFood3 from './assets/7OXyDzZ94Oh3.jpg';
import tiffinService1 from './assets/jULJVes1Uv9s.jpg';
import tiffinService2 from './assets/qWWWMZDfByE3.jpg';

// Import generated images
import heroBanner from './assets/hero-banner.png';
import tiffinHero from './assets/tiffin-hero.png';
import cateringEvent from './assets/catering-event.png';

// Import company logo
import companyLogo from './assets/company-logo.jpg';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState('monday');
  
  // Authentication state
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  
  // Ratings state
  const [ratings, setRatings] = useState([
    {
      id: 1,
      user: "Priya Sharma",
      rating: 5,
      review: "The best tiffin service in the city! Fresh, delicious food delivered on time every day.",
      category: "overall",
      date: "2024-01-15",
      verified: true
    },
    {
      id: 2,
      user: "Rajesh Kumar",
      rating: 5,
      review: "Amazing variety and taste. The weekly menu keeps things interesting and the quality is consistent.",
      category: "food",
      date: "2024-01-10",
      verified: true
    },
    {
      id: 3,
      user: "Anita Patel",
      rating: 5,
      review: "Perfect for busy professionals like me. Healthy, homestyle cooking without the hassle.",
      category: "delivery",
      date: "2024-01-08",
      verified: true
    }
  ]);

  // Load user from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem('shinySpoonUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    const savedRatings = localStorage.getItem('shinySpoonRatings');
    if (savedRatings) {
      setRatings(JSON.parse(savedRatings));
    }
  }, []);

  // Save user to localStorage when user state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('shinySpoonUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('shinySpoonUser');
    }
  }, [user]);

  // Save ratings to localStorage when ratings change
  useEffect(() => {
    localStorage.setItem('shinySpoonRatings', JSON.stringify(ratings));
  }, [ratings]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setIsMenuOpen(false);
  };

  const handleSubmitRating = (newRating) => {
    setRatings(prev => [newRating, ...prev]);
  };

  // Weekly menu data - Updated menu
  const weeklyMenu = {
    sunday: {
      lunch: "Biryani + Raita + Papad",
      dinner: "Roti (4 pcs) + Mix Veg"
    },
    monday: {
      lunch: "Rice + Daal + Egg Curry",
      dinner: "Roti (4 pcs) + Tadka"
    },
    tuesday: {
      lunch: "Rice + Daal + Sabji",
      dinner: "Puri (5 pcs) + Kheer"
    },
    wednesday: {
      lunch: "Rice + Daal + Curry",
      dinner: "Roti (1pcs) + Soyabean Sabji"
    },
    thursday: {
      lunch: "Rice + Daal + Sabji",
      dinner: "Roti (4 pcs) + Chicken Changhezi"
    },
    friday: {
      lunch: "Pulav + Chicken + Salad + Papad",
      dinner: "Roti (4pcs) + Sabji"
    },
    saturday: {
      lunch: "Khichdi + Aloo Bharta",
      dinner: "Puri (5 pcs) + Chola"
    }
  };

  const features = [
    {
      icon: <ChefHat className="w-8 h-8" />,
      title: "Expert Chefs",
      description: "Our experienced chefs prepare authentic Indian cuisine with traditional recipes"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Fresh Ingredients",
      description: "We use only the freshest ingredients sourced daily for maximum flavor and nutrition"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Timely Delivery",
      description: "Hot, fresh meals delivered right to your doorstep at the perfect time"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Assured",
      description: "Every meal is prepared with the highest standards of hygiene and quality"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      rating: 5,
      comment: "The best tiffin service in the city! Fresh, delicious food delivered on time every day."
    },
    {
      name: "Rajesh Kumar",
      rating: 5,
      comment: "Amazing variety and taste. The weekly menu keeps things interesting and the quality is consistent."
    },
    {
      name: "Anita Patel",
      rating: 5,
      comment: "Perfect for busy professionals like me. Healthy, homestyle cooking without the hassle."
    }
  ];

  const galleryImages = [
    { src: indianFood1, alt: "Traditional Indian Thali" },
    { src: cateringFood1, alt: "Catering Setup" },
    { src: tiffinService1, alt: "Tiffin Service" },
    { src: indianFood2, alt: "Delicious Curry" },
    { src: cateringFood2, alt: "Buffet Spread" },
    { src: tiffinService2, alt: "Tiffin Containers" },
    { src: indianFood3, alt: "Indian Feast" },
    { src: cateringFood3, alt: "Professional Catering" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img src={companyLogo} alt="The Shiny Spoon Logo" className="w-10 h-10 rounded-full" />
              <span className="text-2xl font-bold text-gray-800">The Shiny Spoon</span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-orange-600 transition-colors">Home</a>
              <a href="#menu" className="text-gray-700 hover:text-orange-600 transition-colors">Menu</a>
              <a href="#services" className="text-gray-700 hover:text-orange-600 transition-colors">Services</a>
              <a href="#gallery" className="text-gray-700 hover:text-orange-600 transition-colors">Gallery</a>
              <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">Contact</a>
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-orange-600" />
                    </div>
                    <span className="text-gray-700 font-medium">{user.name}</span>
                  </div>
                  <motion.button 
                    onClick={() => setIsRatingModalOpen(true)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-full hover:bg-yellow-600 transition-colors text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Rate Us
                  </motion.button>
                  <motion.button 
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-gray-800 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <LogOut className="w-5 h-5" />
                  </motion.button>
                </div>
              ) : (
                <motion.button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="bg-orange-600 text-white px-6 py-2 rounded-full hover:bg-orange-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Login / Sign Up
                </motion.button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="md:hidden bg-white border-t"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="px-4 py-2 space-y-2">
                <a href="#home" className="block py-2 text-gray-700">Home</a>
                <a href="#menu" className="block py-2 text-gray-700">Menu</a>
                <a href="#services" className="block py-2 text-gray-700">Services</a>
                <a href="#gallery" className="block py-2 text-gray-700">Gallery</a>
                <a href="#contact" className="block py-2 text-gray-700">Contact</a>
                
                {user ? (
                  <div className="pt-2 border-t border-gray-200">
                    <div className="flex items-center space-x-2 py-2">
                      <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                        <User className="w-3 h-3 text-orange-600" />
                      </div>
                      <span className="text-gray-700 font-medium">{user.name}</span>
                    </div>
                    <button 
                      onClick={() => {
                        setIsRatingModalOpen(true);
                        setIsMenuOpen(false);
                      }}
                      className="w-full bg-yellow-500 text-white py-2 rounded-full mt-2"
                    >
                      Rate Us
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="w-full text-gray-600 py-2 mt-2"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      setIsAuthModalOpen(true);
                      setIsMenuOpen(false);
                    }}
                    className="w-full bg-orange-600 text-white py-2 rounded-full mt-2"
                  >
                    Login / Sign Up
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
                Delicious
                <span className="text-orange-600"> Home-Style</span>
                <br />Meals Delivered
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Experience authentic Indian cuisine with our premium tiffin and catering services. 
                Fresh, healthy, and delicious meals prepared with love and delivered to your doorstep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  className="bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Your Subscription
                </motion.button>
                <motion.button 
                  className="border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-600 hover:text-white transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Menu
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={heroBanner} 
                  alt="Delicious Indian Food" 
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Star className="w-6 h-6 text-green-600 fill-current" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">4.9/5 Rating</p>
                    <p className="text-sm text-gray-600">500+ Happy Customers</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose The Shiny Spoon?</h2>
            <p className="text-xl text-gray-600">We're committed to delivering the best dining experience</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Menu Section */}
      <section id="menu" className="py-20 bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Weekly Menu</h2>
            <p className="text-xl text-gray-600">Carefully planned meals for every day of the week</p>
          </motion.div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {Object.keys(weeklyMenu).map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                    activeDay === day 
                      ? 'bg-orange-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                  }`}
                >
                  {day.charAt(0).toUpperCase() + day.slice(1)}
                </button>
              ))}
            </div>

            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {['lunch', 'dinner'].map((meal) => (
                <div key={meal} className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <Utensils className="w-6 h-6 text-orange-600 mr-2" />
                    <h3 className="text-xl font-semibold text-gray-800 capitalize">{meal}</h3>
                  </div>
                  <p className="text-gray-700 text-lg">{weeklyMenu[activeDay][meal]}</p>
                </div>
              ))}
            </motion.div>

            <div className="mt-8 p-6 bg-blue-50 rounded-2xl">
              <h4 className="font-semibold text-gray-800 mb-3 text-lg">Pricing & Timing:</h4>
              <div className="grid md:grid-cols-2 gap-4 text-gray-700">
                <div>
                  <p className="font-semibold text-orange-600">Price: ₹3000/-</p>
                  <p className="text-sm text-gray-600 mt-1">Monthly subscription</p>
                </div>
                <div>
                  <p className="font-semibold">Timing:</p>
                  <p className="text-sm">Lunch: 01:00 pm to 02:00 pm</p>
                  <p className="text-sm">Dinner: 08:30 pm to 09:00 pm</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-blue-200">
                <h4 className="font-semibold text-gray-800 mb-2">Special Notes:</h4>
                <ul className="text-gray-600 space-y-1 text-sm">
                  <li>• Roti provided as per your preference</li>
                  <li>• Separate tiffin containers available</li>
                  <li>• Custom meal plans available on request</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive catering solutions for all your needs</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Calendar className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Daily Tiffin Service</h3>
                    <p className="text-gray-600">Fresh, homestyle meals delivered daily to your doorstep. Perfect for busy professionals and students.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Users className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Event Catering</h3>
                    <p className="text-gray-600">Professional catering services for weddings, corporate events, parties, and special occasions.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Heart className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Custom Meal Plans</h3>
                    <p className="text-gray-600">Personalized meal plans tailored to your dietary preferences and nutritional requirements.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img src={cateringEvent} alt="Catering Service" className="rounded-2xl shadow-lg" />
                <img src={tiffinHero} alt="Tiffin Service" className="rounded-2xl shadow-lg mt-8" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Food Gallery</h2>
            <p className="text-xl text-gray-600">A glimpse of our delicious offerings</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Real feedback from our satisfied customers</p>
            {!user && (
              <motion.button
                onClick={() => setIsAuthModalOpen(true)}
                className="mt-4 bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Login to Leave a Review
              </motion.button>
            )}
          </motion.div>

          <RatingDisplay ratings={ratings} />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-orange-600 to-yellow-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl opacity-90">Ready to start your culinary journey with us?</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Call Us</p>
                    <p className="opacity-90">+91 7033015832</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Email Us</p>
                    <p className="opacity-90">theshinyspoon2025@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <Clock className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Service Hours</p>
                    <p className="opacity-90">Daily: 7:00 AM - 10:00 PM</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <MapPin className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Service Area</p>
                    <p className="opacity-90">City-wide delivery available</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Start Your Subscription</h3>
              <form className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <textarea 
                  placeholder="Special Requirements" 
                  rows="3"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                ></textarea>
                <motion.button 
                  type="submit"
                  className="w-full bg-white text-orange-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started Today
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src={companyLogo} alt="The Shiny Spoon Logo" className="w-8 h-8 rounded-full" />
                <span className="text-2xl font-bold">The Shiny Spoon</span>
              </div>
              <p className="text-gray-400">
                Delivering authentic Indian cuisine with love and care. 
                Your satisfaction is our priority.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Menu</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <p>Phone: +91 7033015832</p>
                <p>Email: theshinyspoon2025@gmail.com</p>
                <p>Available: 7 Days a Week</p>
                <p>Delivery: City-wide</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 The Shiny Spoon. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />
      
      <RatingModal 
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        onSubmitRating={handleSubmitRating}
        user={user}
      />
    </div>
  );
};

export default App;

