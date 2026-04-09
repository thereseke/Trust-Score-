import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'sw', name: 'Kiswahili', flag: '🇰🇪' },
  { code: 'wo', name: 'Wolof', flag: '🇸🇳' }
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
            i18n.language === lang.code
              ? 'bg-[#1B4332] text-white border-[#1B4332]'
              : 'bg-white text-gray-600 border-gray-200 hover:border-[#52B788]'
          }`}
        >
          <span>{lang.flag}</span>
          <span className="text-xs font-medium">{lang.name}</span>
        </button>
      ))}
    </div>
  );
}
