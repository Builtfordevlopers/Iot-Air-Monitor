import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { WiDaySunny, WiNightClear } from 'react-icons/wi';
import { FaFan, FaChartLine, FaHome } from 'react-icons/fa';

export default function Layout({ children }) {
  const [mounted, setMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // You can implement actual theme switching here
  };

  if (!mounted) return null;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900' : 'bg-gradient-to-br from-blue-400 via-indigo-300 to-purple-400'
    }`}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navbar */}
      <nav className="relative glass-dark border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <FaFan className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">AirIQ</h1>
                <p className="text-xs text-indigo-200">Smart Air Monitor</p>
              </div>
            </motion.div>

            {/* Navigation Links */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="hidden md:flex items-center space-x-8"
            >
              <a href="#" className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors">
                <FaHome />
                <span>Dashboard</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors">
                <FaChartLine />
                <span>Analytics</span>
              </a>
            </motion.div>

            {/* Right side */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4"
            >
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
              >
                {isDarkMode ? <WiDaySunny className="text-yellow-400 text-2xl" /> : <WiNightClear className="text-indigo-200 text-2xl" />}
              </button>

              {/* User avatar */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                <span className="text-white font-semibold">IQ</span>
              </div>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Toast notifications */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          },
          success: {
            icon: '🌬️',
            style: {
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            },
          },
          error: {
            icon: '⚠️',
            style: {
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            },
          },
        }}
      />
    </div>
  );
}