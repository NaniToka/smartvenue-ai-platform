import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  color?: string;
}

const StatCard = ({ label, value, subValue, icon, color = 'blue' }: StatCardProps) => {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    green: 'bg-green-500/10 border-green-500/20 text-green-400',
    yellow: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    red: 'bg-red-500/10 border-red-500/20 text-red-400',
    orange: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`p-6 rounded-2xl border ${colorMap[color] || colorMap.blue} bg-slate-900/50 backdrop-blur-sm shadow-xl`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-lg bg-white/5 border border-white/5">
          {icon}
        </div>
      </div>
      <div>
        <div className="text-3xl font-bold text-white mb-1">{value}</div>
        <div className="text-sm font-medium opacity-80 mb-2">{label}</div>
        {subValue && (
          <div className="text-xs opacity-60 flex items-center gap-1">
             {subValue}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;
