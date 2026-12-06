import { BilingualText, LanguageMode } from '@/types/physics';

export function pickText(text: BilingualText, lang: LanguageMode): string {
  if (lang === 'hi') return text.hi;
  return text.en;
}

export const UI_COPY = {
  brandTitle: {
    en: 'NEET PHYSICS',
    hi: 'NEET भौतिकी',
  },
  brandSubtitle: {
    en: 'Ultimate Learning Hub',
    hi: 'संपूर्ण अध्ययन केंद्र',
  },
  nav: {
    home: { en: 'Dashboard', hi: 'डैशबोर्ड' },
    explorer: { en: 'Formula Explorer', hi: 'फ़ॉर्मूला एक्सप्लोरर' },
    revision: { en: 'Quick Revision', hi: 'त्वरित पुनरावृत्ति' },
    pyq: { en: 'PYQ Practice', hi: 'PYQ अभ्यास' },
    mockTest: { en: 'Mock Test', hi: 'मॉक टेस्ट' },
    bookmarks: { en: 'Bookmarks', hi: 'बुकमार्क' },
    progress: { en: 'Progress', hi: 'प्रगति' },
    about: { en: 'About & Syllabus', hi: 'परिचय और पाठ्यक्रम' },
  },
  common: {
    searchPlaceholder: {
      en: 'Search chapters, formulas, topics, or PYQs...',
      hi: 'अध्याय, सूत्र, विषय या प्रश्न खोजें...',
    },
    allChapters: { en: 'All Chapters', hi: 'सभी अध्याय' },
    class11: { en: 'Class 11', hi: 'कक्षा 11' },
    class12: { en: 'Class 12', hi: 'कक्षा 12' },
    copyFormula: { en: 'Copy Formula', hi: 'सूत्र कॉपी करें' },
    copied: { en: 'Copied!', hi: 'कॉपी हो गया!' },
    bookmark: { en: 'Bookmark', hi: 'बुकमार्क करें' },
    bookmarked: { en: 'Bookmarked', hi: 'बुकमार्क किया गया' },
    markLearned: { en: 'Mark Learned', hi: 'सीखा हुआ चिह्नित करें' },
    learned: { en: 'Learned', hi: 'सीखा हुआ' },
    expandDetails: { en: 'Show Explanation', hi: 'व्याख्या देखें' },
    collapseDetails: { en: 'Hide Explanation', hi: 'व्याख्या छिपाएं' },
    expandAll: { en: 'Expand All', hi: 'सभी खोलें' },
    collapseAll: { en: 'Collapse All', hi: 'सभी बंद करें' },
    submitAnswer: { en: 'Submit Answer', hi: 'उत्तर सबमिट करें' },
    correct: { en: 'Correct (+4)', hi: 'सही (+4)' },
    incorrect: { en: 'Incorrect (-1)', hi: 'गलत (-1)' },
    verifiedPyq: { en: 'Verified PYQ', hi: 'सत्यापित PYQ' },
    practiceQuestion: { en: 'NEET-Style Practice', hi: 'NEET अभ्यास प्रश्न' },
    easy: { en: 'Easy', hi: 'आसान' },
    medium: { en: 'Medium', hi: 'मध्यम' },
    hard: { en: 'Hard', hi: 'कठिन' },
    unit: { en: 'Unit', hi: 'इकाई' },
    formulas: { en: 'Formulas', hi: 'सूत्र' },
    questions: { en: 'Questions', hi: 'प्रश्न' },
    noResults: { en: 'No matching items found.', hi: 'कोई मेल खाने वाला परिणाम नहीं मिला।' },
  },
} as const;
