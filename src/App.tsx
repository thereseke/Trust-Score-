import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, MessageSquare, Wallet, Upload, Info, ChevronRight } from 'lucide-react';
import './i18n';

import { LanguageSwitcher } from './components/LanguageSwitcher';
import { TransactionUpload } from './components/TransactionUpload';
import { ScoreDashboard } from './components/ScoreDashboard';
import { AkiliBot } from './components/AkiliBot';
import { SavingsPlan } from './components/SavingsPlan';
import { LoanComparison } from './components/LoanComparison';
import { calculateTrustScore, parseCSV, ScoreResult } from './ml/trustscore_model';

export default function App() {
  const { t } = useTranslation();
  const [view, setView] = useState<'home' | 'upload' | 'dashboard' | 'chat' | 'savings'>('home');
  const [scoreResult, setScoreResult] = useState<ScoreResult | null>(null);

  const handleUpload = (csvText: string) => {
    const features = parseCSV(csvText);
    const result = calculateTrustScore(features);
    setScoreResult(result);
    setView('dashboard');
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white font-sans text-gray-900 relative pb-20">
      {/* Header */}
      <header className="p-6 flex items-center justify-between bg-white sticky top-0 z-50 border-b border-gray-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#1B4332] rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xs">TS</span>
          </div>
          <h1 className="font-black text-xl tracking-tight text-[#1B4332]">TrustScore AI</h1>
        </div>
        <LanguageSwitcher />
      </header>

      <main>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-6"
            >
              <div className="py-12 text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-24 h-24 bg-[#52B788]/10 rounded-3xl mx-auto flex items-center justify-center mb-6"
                >
                  <ShieldCheckIcon className="text-[#1B4332] w-12 h-12" />
                </motion.div>
                <h2 className="text-4xl font-black text-[#1B4332] leading-tight mb-4">
                  {t('tagline')}
                </h2>
                <p className="text-gray-500 mb-10">
                  Unlock micro-investments and fair credit using your mobile money history.
                </p>
                
                <button
                  onClick={() => setView('upload')}
                  className="w-full py-5 bg-[#1B4332] text-white rounded-2xl font-bold text-lg shadow-xl shadow-[#1B4332]/20 flex items-center justify-center gap-3 hover:bg-[#1B4332]/90 transition-all active:scale-95"
                >
                  <Upload size={20} />
                  {t('upload_cta')}
                </button>
              </div>

              <div className="mt-12">
                <h3 className="font-bold text-[#1B4332] mb-6 flex items-center gap-2">
                  <Info size={18} className="text-[#52B788]" />
                  {t('how_it_works')}
                </h3>
                <div className="space-y-6">
                  {[
                    { title: 'Upload History', desc: 'Securely share your Wave or M-Pesa CSV.' },
                    { title: 'AI Analysis', desc: 'Our model calculates your behavioral trust score.' },
                    { title: 'Unlock Capital', desc: 'Access micro-loans and personalized savings.' }
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 font-bold text-[#1B4332] text-sm">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1B4332]">{step.title}</h4>
                        <p className="text-sm text-gray-400">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <TransactionUpload onUpload={handleUpload} />
            </motion.div>
          )}

          {view === 'dashboard' && scoreResult && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ScoreDashboard result={scoreResult} />
              <LoanComparison />
            </motion.div>
          )}

          {view === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="p-6"
            >
              <AkiliBot userScore={scoreResult || undefined} />
            </motion.div>
          )}

          {view === 'savings' && (
            <motion.div
              key="savings"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SavingsPlan />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
        <NavButton 
          active={view === 'home' || view === 'dashboard'} 
          onClick={() => setView(scoreResult ? 'dashboard' : 'home')} 
          icon={LayoutDashboard} 
          label="Home" 
        />
        <NavButton 
          active={view === 'chat'} 
          onClick={() => setView('chat')} 
          icon={MessageSquare} 
          label="Akili" 
        />
        <NavButton 
          active={view === 'savings'} 
          onClick={() => setView('savings')} 
          icon={Wallet} 
          label="Save" 
        />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-[#1B4332]' : 'text-gray-300 hover:text-gray-500'}`}
    >
      <Icon size={24} strokeWidth={active ? 2.5 : 2} />
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
      {active && <motion.div layoutId="nav-dot" className="w-1 h-1 bg-[#1B4332] rounded-full" />}
    </button>
  );
}

function ShieldCheckIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
