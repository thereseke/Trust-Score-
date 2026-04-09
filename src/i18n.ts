import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      tagline: "Your Trust, Your Future",
      upload_cta: "Upload your mobile money history",
      how_it_works: "How it works",
      analyze: "Analyze My Trustworthiness",
      score_tier_emerging: "Emerging",
      score_tier_growing: "Growing",
      score_tier_trusted: "Trusted",
      score_tier_elite: "Elite",
      savings_plan: "Savings Plan",
      akili_bot: "Akili Bot",
      loan_comparison: "Your score saves you 37% vs informal loans"
    }
  },
  fr: {
    translation: {
      tagline: "Votre confiance, votre avenir",
      upload_cta: "Téléchargez votre historique mobile money",
      how_it_works: "Comment ça marche",
      analyze: "Analyser ma fiabilité",
      score_tier_emerging: "Émergent",
      score_tier_growing: "En croissance",
      score_tier_trusted: "De confiance",
      score_tier_elite: "Élite",
      savings_plan: "Plan d'épargne",
      akili_bot: "Akili Bot",
      loan_comparison: "Votre score vous fait économiser 37% par rapport aux prêts informels"
    }
  },
  sw: {
    translation: {
      tagline: "Imani Yako, Wakati Wako Ujao",
      upload_cta: "Pakia historia yako ya pesa ya simu",
      how_it_works: "Jinsi inavyofanya kazi",
      analyze: "Changanua Uaminifu Wangu",
      score_tier_emerging: "Inayochipuka",
      score_tier_growing: "Inayokua",
      score_tier_trusted: "Inayoaminika",
      score_tier_elite: "Wasomi",
      savings_plan: "Mpango wa Akiba",
      akili_bot: "Akili Bot",
      loan_comparison: "Alama yako inakuokoa 37% dhidi ya mikopo isiyo rasmi"
    }
  },
  wo: {
    translation: {
      tagline: "Sa Ngor, Sa Kanaman",
      upload_cta: "Yebal sa jaar-jaaru xaalis ci telefon",
      how_it_works: "Naka lauy doxé",
      analyze: "Xool ma ndax mën nañ ma woolu",
      score_tier_emerging: "Féer",
      score_tier_growing: "Megg",
      score_tier_trusted: "Wóolu",
      score_tier_elite: "Gënn",
      savings_plan: "Palanu denc",
      akili_bot: "Akili Bot",
      loan_comparison: "Sa natt mën na la wàññil 37% ci li ngay fey boru mbedd"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
