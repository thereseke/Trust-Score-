import React from 'react';
import { useTranslation } from 'react-i18next';
import { Target, Calendar, ArrowRight, GraduationCap, Briefcase, HeartPulse, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export function SavingsPlan() {
  const { t } = useTranslation();

  const goals = [
    { title: 'Emergency Fund', icon: ShieldAlert, target: 'D5,000', progress: 45, color: 'bg-amber-500' },
    { title: 'School Fees', icon: GraduationCap, target: 'D12,000', progress: 20, color: 'bg-blue-500' },
    { title: 'Business Stock', icon: Briefcase, target: 'D8,500', progress: 75, color: 'bg-[#52B788]' },
    { title: 'Medical Fund', icon: HeartPulse, target: 'D3,000', progress: 10, color: 'bg-rose-500' },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-[#1B4332]">{t('savings_plan')}</h3>
        <button className="text-[#52B788] text-sm font-bold flex items-center gap-1">
          Add Goal <ArrowRight size={16} />
        </button>
      </div>

      <div className="space-y-4">
        {goals.map((goal, idx) => (
          <motion.div
            key={goal.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 ${goal.color}/10 rounded-xl flex items-center justify-center`}>
                  <goal.icon className={`${goal.color.replace('bg-', 'text-')}`} size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332]">{goal.title}</h4>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Target size={12} />
                    <span>Target: {goal.target}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-[#1B4332]">{goal.progress}%</span>
              </div>
            </div>
            
            <div className="w-full h-2 bg-gray-50 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${goal.progress}%` }}
                className={`h-full ${goal.color}`}
              />
            </div>
            
            <div className="mt-4 flex items-center justify-between text-[10px] text-gray-400 font-medium uppercase tracking-wider">
              <div className="flex items-center gap-1">
                <Calendar size={10} />
                <span>Est. 4 months left</span>
              </div>
              <span>Daily Save: D45</span>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="w-full mt-8 py-4 bg-[#52B788] text-white rounded-xl font-bold shadow-lg shadow-[#52B788]/20 hover:bg-[#52B788]/90 transition-all active:scale-95">
        Start Saving Today
      </button>
    </div>
  );
}
