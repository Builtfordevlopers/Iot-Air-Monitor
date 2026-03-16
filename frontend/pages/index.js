import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import socket from '../lib/socket';
import AirQualityCard from '../components/AirQualityCard';
import TempHumidCard from '../components/TempHumidCard';
import Charts from '../components/Charts';
import FanControl from '../components/FanControl';
import DeviceStatus from '../components/DeviceStatus';
import Layout from '../components/Layout';
import { FaArrowUp, FaArrowDown, FaExclamationTriangle } from 'react-icons/fa';

export default function Home() {
  const [latestData, setLatestData] = useState(null);
  const [history, setHistory] = useState([]);
  const [deviceOnline, setDeviceOnline] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [previousDust, setPreviousDust] = useState(null);

  useEffect(() => {
    // Fetch initial data
fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/history`)
  .then(res => res.json())
  .then(data => {
    if (Array.isArray(data)) {
      setHistory(data);
    } else {
      console.error('History data is not an array:', data);
      setHistory([]);
    }
  })
  .catch(() => setDeviceOnline(false));

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/latest`)
      .then(res => res.json())
      .then(data => {
        setLatestData(data);
        setPreviousDust(data?.dust);
      })
      .catch(() => setDeviceOnline(false));

    // Real-time updates
    socket.on('newSensorData', (data) => {
      setPreviousDust(latestData?.dust);
      setLatestData(data);
      setHistory(prev => [...prev.slice(-99), data]);
      setDeviceOnline(true);
      
      // Show alerts based on air quality
      if (data.dust > 150) {
        toast.error('⚠️ DANGER: Air quality is hazardous!', {
          duration: 5000,
          icon: '🚨',
        });
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
      } else if (data.dust > 75) {
        toast.success('🌬️ Air quality is moderate', {
          icon: '💨',
        });
      }
    });

    socket.on('connect', () => setDeviceOnline(true));
    socket.on('disconnect', () => setDeviceOnline(false));

    return () => {
      socket.off('newSensorData');
      socket.off('connect');
      socket.off('disconnect');
    };
  }, [latestData]);

  // Calculate dust trend
  const getDustTrend = () => {
    if (!previousDust || !latestData?.dust) return null;
    const diff = latestData.dust - previousDust;
    if (Math.abs(diff) < 1) return null;
    return diff > 0 ? 'up' : 'down';
  };

  const trend = getDustTrend();

  return (
    <Layout>
      {/* Alert Banner */}
      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="mb-6 p-4 bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-500/30 rounded-2xl backdrop-blur-lg"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-red-500/30 flex items-center justify-center">
                <FaExclamationTriangle className="text-red-400 text-xl" />
              </div>
              <div>
                <h3 className="text-red-400 font-bold">Air Quality Alert</h3>
                <p className="text-red-300 text-sm">Dust levels are dangerous! Close windows and turn on purifier.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Overview */}
      <div className="mb-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-4"
        >
          <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-indigo-200">Last updated:</span>
            <span className="text-white font-mono bg-white/5 px-3 py-1 rounded-lg">
              {latestData ? new Date(latestData.timestamp).toLocaleTimeString() : '--:--:--'}
            </span>
          </div>
        </motion.div>

        {/* Main Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AirQualityCard dust={latestData?.dust} />
          <TempHumidCard type="temp" value={latestData?.temperature} />
          <TempHumidCard type="humidity" value={latestData?.humidity} />
          <DeviceStatus online={deviceOnline} />
        </div>

        {/* Quick Stats Row */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4"
        >
          <div className="glass-dark rounded-xl p-3 flex items-center justify-between">
            <span className="text-indigo-200">Readings</span>
            <span className="text-white font-bold">{history.length}</span>
          </div>
          <div className="glass-dark rounded-xl p-3 flex items-center justify-between">
            <span className="text-indigo-200">Avg Dust</span>
            <span className="text-white font-bold">
              {history.length > 0 
                ? Math.round(history.reduce((acc, curr) => acc + curr.dust, 0) / history.length) 
                : '--'} µg
            </span>
          </div>
          <div className="glass-dark rounded-xl p-3 flex items-center justify-between">
            <span className="text-indigo-200">Trend</span>
            <div className="flex items-center">
              {trend === 'up' && <FaArrowUp className="text-red-400 mr-1" />}
              {trend === 'down' && <FaArrowDown className="text-green-400 mr-1" />}
              <span className="text-white">
                {trend === 'up' ? 'Rising' : trend === 'down' ? 'Falling' : 'Stable'}
              </span>
            </div>
          </div>
          <div className="glass-dark rounded-xl p-3 flex items-center justify-between">
            <span className="text-indigo-200">Status</span>
            <span className={`font-bold ${deviceOnline ? 'text-green-400' : 'text-red-400'}`}>
              {deviceOnline ? 'Active' : 'Inactive'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Fan Control Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <FanControl />
      </motion.div>

      {/* Charts Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full mr-3"></span>
          Historical Data
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Charts 
            data={history} 
            metric="dust" 
            label="Dust Particle Concentration" 
            color="#f59e0b" 
          />
          <Charts 
            data={history} 
            metric="temperature" 
            label="Temperature Reading" 
            color="#3b82f6" 
          />
          <Charts 
            data={history} 
            metric="humidity" 
            label="Humidity Level" 
            color="#10b981" 
          />
          {/* Empty chart placeholder for future use */}
          <div className="glass-dark rounded-2xl p-6 flex items-center justify-center">
            <p className="text-indigo-200 text-center">
              More analytics coming soon...
              <br />
              <span className="text-sm"> VOC, CO2, Pressure</span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center text-indigo-300 text-sm"
      >
        <p>Smart Air Quality Monitor v1.0 | Real-time updates every 5 seconds</p>
      </motion.footer>
    </Layout>
  );
}