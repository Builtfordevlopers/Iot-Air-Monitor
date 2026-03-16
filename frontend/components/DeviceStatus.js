import { motion } from 'framer-motion';
import { FaWifi, FaMicrochip, FaBatteryFull, FaBatteryQuarter, FaSignal, FaClock } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function DeviceStatus({ online }) {
  const [signalStrength, setSignalStrength] = useState(80);
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [uptime, setUptime] = useState(0);
  const [lastSeen, setLastSeen] = useState(new Date());

  useEffect(() => {
    if (online) {
      const interval = setInterval(() => {
        setUptime(prev => prev + 1);
        setLastSeen(new Date());
        // Simulate signal strength fluctuation
        setSignalStrength(prev => Math.max(60, Math.min(100, prev + (Math.random() - 0.5) * 5)));
        // Simulate battery drain (very slow)
        setBatteryLevel(prev => Math.max(15, prev - 0.005));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [online]);

  const formatUptime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getBatteryIcon = () => {
    if (batteryLevel > 70) return <FaBatteryFull className="text-green-400 text-xl" />;
    if (batteryLevel > 30) return <FaBatteryQuarter className="text-yellow-400 text-xl" />;
    return <FaBatteryQuarter className="text-red-400 text-xl" />;
  };

  const getSignalBars = () => {
    const bars = 4;
    const activeBars = Math.floor((signalStrength / 100) * bars);
    return (
      <div className="flex space-x-1">
        {[...Array(bars)].map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-${i + 3} rounded-full ${
              i < activeBars ? 'bg-green-400' : 'bg-gray-600'
            } transition-all duration-500`}
            style={{ height: `${(i + 1) * 4}px` }}
          />
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ 
        scale: 1.02,
        transition: { type: "spring", stiffness: 300 }
      }}
      className="relative overflow-hidden rounded-2xl p-6 glass-dark border border-white/20 shadow-2xl"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10"></div>
      
      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
              <FaMicrochip className="text-white text-xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">ESP8266 NodeMCU</h3>
              <p className="text-xs text-indigo-200">Firmware v1.2.0</p>
            </div>
          </div>
          
          {/* Status badge */}
          <motion.div
            animate={{ 
              scale: online ? [1, 1.1, 1] : 1,
              backgroundColor: online ? ['rgba(34,197,94,0.2)', 'rgba(34,197,94,0.3)', 'rgba(34,197,94,0.2)'] : 'rgba(239,68,68,0.2)'
            }}
            transition={{ duration: 2, repeat: online ? Infinity : 0 }}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              online ? 'text-green-400' : 'text-red-400'
            }`}
            style={{ backgroundColor: online ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)' }}
          >
            {online ? '● ACTIVE' : '○ OFFLINE'}
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Signal Strength */}
          <div className="bg-white/5 rounded-xl p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <FaWifi className="text-indigo-300" />
              <span className="text-xs text-indigo-200">Signal</span>
            </div>
            <div className="flex items-center justify-between">
              {getSignalBars()}
              <span className="text-sm font-bold text-white">{Math.round(signalStrength)}%</span>
            </div>
          </div>

          {/* Battery Level */}
          <div className="bg-white/5 rounded-xl p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              {getBatteryIcon()}
              <span className="text-xs text-indigo-200">Battery</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">{Math.round(batteryLevel)}%</span>
              </div>
              <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                <motion.div 
                  className={`h-full rounded-full ${
                    batteryLevel > 70 ? 'bg-green-500' : 
                    batteryLevel > 30 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${batteryLevel}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Device Info */}
        <div className="space-y-3">
          {/* Uptime */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <FaClock className="text-indigo-300" />
              <span className="text-indigo-200">Uptime</span>
            </div>
            <motion.span 
              key={uptime}
              initial={{ opacity: 0.5, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-white bg-white/5 px-2 py-1 rounded-lg"
            >
              {formatUptime(uptime)}
            </motion.span>
          </div>

          {/* Last Seen */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <FaSignal className="text-indigo-300" />
              <span className="text-indigo-200">Last Update</span>
            </div>
            <span className="text-white">
              {lastSeen.toLocaleTimeString()}
            </span>
          </div>

          {/* MAC Address (example) */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <FaMicrochip className="text-indigo-300" />
              <span className="text-indigo-200">MAC</span>
            </div>
            <span className="font-mono text-xs text-white bg-white/5 px-2 py-1 rounded-lg">
              5C:CF:7F:12:AB:34
            </span>
          </div>
        </div>

        {/* Live indicator */}
        {online && (
          <motion.div 
            className="mt-4 flex items-center justify-center space-x-2 text-xs text-indigo-200"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
            <span>Live data streaming</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}