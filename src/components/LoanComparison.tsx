import React from 'react';
import { useTranslation } from 'react-i18next';
import { Percent, ShieldCheck, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function LoanComparison() {
  const { t } = useTranslation();

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#F4A261]/10 border border-[#F4A261]/20 rounded-3xl p-6 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-[#E76F51] mb-2">
            <ShieldCheck size={20} />
            <span className="font-bold text-sm uppercase tracking-wider">Trust Advantage</span>
          </div>
          <h3 className="text-2xl font-black text-[#1B4332] leading-tight mb-4">
            {t('loan_comparison')}
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/50 p-4 rounded-2xl">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Informal Lender</p>
              <div className="flex items-center gap-1 text-rose-500 font-black text-xl">
                <span>15%</span>
                <span className="text-xs font-medium">/mo</span>
              </div>
            </div>
            <div className="bg-[#1B4332] p-4 rounded-2xl">
              <p className="text-[10px] text-white/50 uppercase font-bold mb-1">TrustScore Rate</p>
              <div className="flex items-center gap-1 text-[#52B788] font-black text-xl">
                <span>4.2%</span>
                <span className="text-xs font-medium">/mo</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 text-xs text-gray-500 leading-relaxed">
            <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
            <p>Based on your current Elite tier. Maintaining this score for 3 months unlocks micro-credit up to D25,000.</p>
          </div>
        </div>

        {/* Decorative background element */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#F4A261]/10 rounded-full blur-3xl" />
      </motion.div>
    </div>
  );
}
