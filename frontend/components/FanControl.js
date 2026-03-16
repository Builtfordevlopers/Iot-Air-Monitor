import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFan, FaPowerOff, FaPlay } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function FanControl() {
  const [isOn, setIsOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [speed, setSpeed] = useState(1); // 1, 2, 3 for speed levels

  const toggleFan = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/fan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state: isOn ? 'OFF' : 'ON' })
      });
      if (res.ok) {
        setIsOn(!isOn);
        toast.success(`Fan turned ${isOn ? 'OFF' : 'ON'}`, {
          icon: isOn ? '🔴' : '🟢',
        });
      }
    } catch (err) {
      toast.error('Failed to control fan');
    } finally {
      setLoading(false);
    }
  };

  const changeSpeed = () => {
    if (!isOn) {
      toast.error('Turn on the fan first!');
      return;
    }
    setSpeed((prev) => (prev % 3) + 1);
    toast.success(`Fan speed set to ${speed === 1 ? 'Low' : speed === 2 ? 'Medium' : 'High'}`);
  };

  const getSpeedColor = () => {
    switch(speed) {
      case 1: return 'from-green-500 to-emerald-600';
      case 2: return 'from-yellow-500 to-orange-500';
      case 3: return 'from-red-500 to-pink-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl p-6 glass-dark border border-white/20 shadow-2xl"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-r from-indigo-500/20 to-purple-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-r from-pink-500/20 to-red-500/20 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <motion.div
              animate={{ rotate: isOn ? 360 : 0 }}
              transition={{ duration: 2, repeat: isOn ? Infinity : 0, ease: "linear" }}
              className={`w-12 h-12 rounded-xl bg-gradient-to-r ${getSpeedColor()} flex items-center justify-center shadow-lg`}
            >
              <FaFan className="text-white text-2xl" />
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white">Air Purifier</h3>
              <p className="text-sm text-indigo-200">{isOn ? 'Running' : 'Stopped'}</p>
            </div>
          </div>
          
          <motion.div
            animate={{ scale: isOn ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 1, repeat: isOn ? Infinity : 0 }}
            className={`px-4 py-2 rounded-xl ${
              isOn ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
            }`}
          >
            {isOn ? 'Active' : 'Inactive'}
          </motion.div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Main power button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleFan}
            disabled={loading}
            className={`flex-1 py-4 rounded-xl font-bold text-white transition-all ${
              isOn 
                ? 'bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700' 
                : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700'
            } shadow-lg flex items-center justify-center space-x-2`}
          >
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              <>
                {isOn ? <FaPowerOff /> : <FaPlay />}
                <span>{isOn ? 'Turn OFF' : 'Turn ON'}</span>
              </>
            )}
          </motion.button>

          {/* Speed control */}
          {isOn && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={changeSpeed}
              className="w-14 h-14 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg flex items-center justify-center text-white font-bold text-xl"
            >
              {speed}
            </motion.button>
          )}
        </div>

        {/* Speed indicator */}
        {isOn && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <div className="flex justify-between text-sm text-indigo-200 mb-1">
              <span>Speed: {speed === 1 ? 'Low' : speed === 2 ? 'Medium' : 'High'}</span>
              <span>{speed}/3</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className={`h-full bg-gradient-to-r ${getSpeedColor()}`}
                initial={{ width: 0 }}
                animate={{ width: `${(speed / 3) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}