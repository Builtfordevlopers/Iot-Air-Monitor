import { motion } from 'framer-motion';
import { WiDust, WiSmog, WiDaySunny } from 'react-icons/wi';
import { FaLeaf, FaExclamationTriangle, FaSkullCrossbones } from 'react-icons/fa';

export default function AirQualityCard({ dust }) {
  const getStatus = (val) => {
    if (val === undefined) return {
      text: 'No Data',
      color: 'text-gray-400',
      bg: 'from-gray-500 to-gray-600',
      icon: <WiSmog className="text-6xl" />,
      description: 'Waiting for sensor data...'
    };
    if (val < 75) return {
      text: 'Excellent',
      color: 'text-emerald-400',
      bg: 'from-emerald-500 to-teal-500',
      icon: <FaLeaf className="text-5xl text-emerald-400" />,
      description: 'Air quality is perfect!'
    };
    if (val < 150) return {
      text: 'Moderate',
      color: 'text-yellow-400',
      bg: 'from-yellow-500 to-orange-500',
      icon: <WiDust className="text-6xl text-yellow-400" />,
      description: 'Sensitive groups should reduce outdoor activity'
    };
    if (val < 200) return {
      text: 'Unhealthy',
      color: 'text-orange-500',
      bg: 'from-orange-500 to-red-500',
      icon: <FaExclamationTriangle className="text-5xl text-orange-500" />,
      description: 'Everyone may begin to experience health effects'
    };
    return {
      text: 'Hazardous',
      color: 'text-red-500',
      bg: 'from-red-500 to-pink-600',
      icon: <FaSkullCrossbones className="text-5xl text-red-500" />,
      description: 'Health alert: everyone may experience serious effects'
    };
  };

  const status = getStatus(dust);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ 
        scale: 1.05,
        transition: { type: "spring", stiffness: 300 }
      }}
      className={`relative overflow-hidden rounded-3xl p-6 shadow-2xl cursor-pointer group`}
      style={{
        background: `linear-gradient(135deg, ${status.bg.split(' ')[1]} 0%, ${status.bg.split(' ')[3]} 100%)`
      }}
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white rounded-full"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-white/80 text-sm font-medium uppercase tracking-wider">Air Quality Index</p>
            <h3 className="text-6xl font-bold text-white mt-2 group-hover:scale-110 transition-transform origin-left">
              {dust !== undefined ? Math.round(dust) : '--'}
            </h3>
            <p className="text-white/90 text-sm mt-1">µg/m³ PM2.5</p>
          </div>
          <div className="animate-float">
            {status.icon}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`text-3xl font-bold text-white`}>{status.text}</span>
          </div>
          <p className="text-white/80 text-sm">{status.description}</p>
        </div>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((dust / 250) * 100, 100)}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-white rounded-full"
            />
          </div>
          <div className="flex justify-between text-xs text-white/60 mt-2">
            <span>Good</span>
            <span>Moderate</span>
            <span>Unhealthy</span>
            <span>Hazardous</span>
          </div>
        </div>
      </div>

      {/* Shine effect on hover */}
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.1) 45%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.1) 55%, transparent 60%)',
          transform: 'skewX(-20deg)',
        }}
        animate={{
          x: ['0%', '200%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </motion.div>
  );
}