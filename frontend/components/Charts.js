import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Area, AreaChart } from 'recharts';
import { motion } from 'framer-motion';

export default function Charts({ data, metric, label, color }) {
  const formattedData = Array.isArray(data) ? data.map(d => ({
  time: new Date(d.timestamp).toLocaleTimeString(),
  value: d[metric]
})) : [];

  const getMetricIcon = () => {
    switch(metric) {
      case 'dust': return '🌫️';
      case 'temperature': return '🌡️';
      case 'humidity': return '💧';
      default: return '📊';
    }
  };

  const getGradient = () => {
    switch(metric) {
      case 'dust': return { start: '#f59e0b', end: '#ef4444' };
      case 'temperature': return { start: '#3b82f6', end: '#ef4444' };
      case 'humidity': return { start: '#06b6d4', end: '#3b82f6' };
      default: return { start: '#8b5cf6', end: '#ec4899' };
    }
  };

  const gradient = getGradient();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      whileHover={{ scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl p-6 glass-dark border border-white/10 shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-r from-${gradient.start} to-${gradient.end} flex items-center justify-center text-2xl`}>
            {getMetricIcon()}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{label}</h3>
            <p className="text-sm text-indigo-200">Last {data.length} readings</p>
          </div>
        </div>
        
        {/* Stats */}
        {data.length > 0 && (
          <div className="flex space-x-4">
            <div className="text-right">
              <p className="text-xs text-indigo-200">Current</p>
              <p className="text-lg font-bold text-white" style={{ color: color }}>
                {data[data.length-1]?.value} {metric === 'dust' ? 'µg/m³' : metric === 'temperature' ? '°C' : '%'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="h-[300px] w-full">
        <ResponsiveContainer>
          <AreaChart data={formattedData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${metric}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={gradient.start} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={gradient.end} stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="time" 
              stroke="#9ca3af"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis 
              stroke="#9ca3af"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0,0,0,0.8)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                color: '#fff',
                padding: '8px 12px'
              }}
              labelStyle={{ color: '#9ca3af' }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="value"
              name={label}
              stroke={color}
              strokeWidth={3}
              fill={`url(#gradient-${metric})`}
              dot={{ fill: color, stroke: color, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 8, fill: color, stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: gradient.start }}></div>
          <span className="text-sm text-indigo-200">Min: {Math.min(...formattedData.map(d => d.value || 0)).toFixed(1)}</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: gradient.end }}></div>
          <span className="text-sm text-indigo-200">Max: {Math.max(...formattedData.map(d => d.value || 0)).toFixed(1)}</span>
        </div>
      </div>
    </motion.div>
  );
}