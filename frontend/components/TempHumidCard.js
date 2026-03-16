import { motion } from 'framer-motion';
import { WiThermometer, WiHumidity } from 'react-icons/wi';
import { FaTemperatureHigh, FaTemperatureLow, FaTint } from 'react-icons/fa';

export default function TempHumidCard({ type, value }) {
  const getConfig = () => {
    if (type === 'temp') {
      return {
        title: 'Temperature',
        icon: <WiThermometer className="text-5xl" />,
        unit: '°C',
        gradient: 'from-orange-500 to-red-500',
        shadow: 'shadow-orange-500/20',
        icon2: value > 25 ? <FaTemperatureHigh /> : <FaTemperatureLow />,
        getStatus: (val) => {
          if (val < 18) return { text: 'Cold', color: 'text-blue-300' };
          if (val < 25) return { text: 'Comfortable', color: 'text-green-300' };
          if (val < 30) return { text: 'Warm', color: 'text-orange-300' };
          return { text: 'Hot', color: 'text-red-300' };
        }
      };
    }
    return {
      title: 'Humidity',
      icon: <WiHumidity className="text-5xl" />,
      unit: '%',
      gradient: 'from-blue-500 to-cyan-500',
      shadow: 'shadow-blue-500/20',
      icon2: <FaTint />,
      getStatus: (val) => {
        if (val < 30) return { text: 'Dry', color: 'text-yellow-300' };
        if (val < 60) return { text: 'Comfortable', color: 'text-green-300' };
        if (val < 80) return { text: 'Humid', color: 'text-blue-300' };
        return { text: 'Very Humid', color: 'text-indigo-300' };
      }
    };
  };

  const config = getConfig();
  const status = value ? config.getStatus(value) : { text: '--', color: 'text-gray-300' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.03,
        rotateY: 5,
        transition: { type: "spring", stiffness: 300 }
      }}
      className={`relative overflow-hidden rounded-2xl p-6 shadow-xl ${config.shadow} cursor-pointer`}
      style={{
        background: `linear-gradient(135deg, ${config.gradient.split(' ')[1]} 0%, ${config.gradient.split(' ')[3]} 100%)`
      }}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-10 -mb-10"></div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-white/80 text-sm font-medium">{config.title}</p>
            <div className="flex items-baseline mt-2">
              <span className="text-5xl font-bold text-white">
                {value !== undefined ? value.toFixed(1) : '--'}
              </span>
              <span className="text-2xl text-white/80 ml-1">{config.unit}</span>
            </div>
          </div>
          <div className="text-white animate-float">
            {config.icon}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-white/90">{config.icon2}</span>
            <span className={`text-lg font-semibold ${status.color}`}>{status.text}</span>
          </div>
          
          {/* Mini progress circle */}
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <motion.div 
              className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <span className="text-white text-xs font-bold">
                {value ? Math.round(value) : '--'}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Trend indicator */}
        <motion.div 
          className="mt-4 text-white/60 text-sm flex items-center space-x-1"
          animate={{
            x: [0, 5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span>Live</span>
          <span className="w-1 h-1 bg-white/60 rounded-full"></span>
          <span>Updating</span>
        </motion.div>
      </div>
    </motion.div>
  );
}