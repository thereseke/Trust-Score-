import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { TrendingUp, ShieldCheck, Users, Wallet, Zap } from 'lucide-react';
import { ScoreResult } from '../ml/trustscore_model';

interface ScoreDashboardProps {
  result: ScoreResult;
}

export function ScoreDashboard({ result }: ScoreDashboardProps) {
  const { t } = useTranslation();
  const { score, tier, breakdown } = result;

  const data = [
    { value: score },
    { value: 850 - score }
  ];

  const COLORS = ['#52B788', '#F1F1F1'];

  const signals = [
    { label: 'Frequency', value: breakdown.frequency, icon: Zap },
    { label: 'Consistency', value: breakdown.consistency, icon: TrendingUp },
    { label: 'Diversity', value: breakdown.diversity, icon: ShieldCheck },
    { label: 'Repayment', value: breakdown.repayment, icon: Wallet },
    { label: 'Network', value: breakdown.network, icon: Users },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 mb-8 text-center"
      >
        <div className="h-64 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="100%"
                startAngle={180}
                endAngle={0}
                innerRadius={80}
                outerRadius={120}
                paddingAngle={0}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-6xl font-black text-[#1B4332]"
            >
              {score}
            </motion.h2>
            <p className="text-gray-400 font-medium uppercase tracking-widest text-xs mt-1">Trust Score</p>
          </div>
        </div>

        <div className="mt-4 inline-block px-6 py-2 bg-[#52B788]/10 text-[#1B4332] rounded-full font-bold text-lg">
          {t(`score_tier_${tier.toLowerCase()}`)}
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {signals.map((signal, idx) => (
          <motion.div
            key={signal.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mb-3">
              <signal.icon className="text-[#52B788]" size={20} />
            </div>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{signal.label}</p>
            <div className="flex items-end gap-2 mt-1">
              <span className="text-xl font-bold text-[#1B4332]">{Math.round(signal.value)}</span>
              <span className="text-[10px] text-gray-300 mb-1">/100</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full mt-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${signal.value}%` }}
                className="h-full bg-[#52B788]"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
