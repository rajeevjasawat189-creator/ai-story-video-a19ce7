import * as React from 'react'

export type Lang = 'en' | 'hi'

const dict = {
  'nav.home': { en: 'Home', hi: 'होम' },
  'nav.create': { en: 'Create Video', hi: 'वीडियो बनाएं' },
  'nav.projects': { en: 'My Projects', hi: 'मेरे प्रोजेक्ट' },
  'nav.pricing': { en: 'Pricing', hi: 'कीमतें' },
  'nav.login': { en: 'Login', hi: 'लॉगिन' },
  'brand.tagline': {
    en: 'Write Your Story, Turn It Into a Movie!',
    hi: 'अपनी कहानी लिखें, उसे फ़िल्म में बदलें!',
  },
  'hero.eyebrow': {
    en: 'AI story-to-video studio · Hindi & English',
    hi: 'AI स्टोरी-टू-वीडियो स्टूडियो · हिंदी और अंग्रेज़ी',
  },
  'hero.title.a': { en: 'Turn Your Stories Into', hi: 'अपनी कहानियों को बदलें' },
  'hero.title.b': { en: 'Amazing Videos', hi: 'शानदार वीडियो में' },
  'hero.body': {
    en: 'Paste a story or upload a TXT/DOCX file. KP Story to Video AI splits it into scenes, paints matching visuals, narrates in Hindi or English, adds subtitles and music — then hands you an editor to perfect every frame.',
    hi: 'कहानी पेस्ट करें या TXT/DOCX फ़ाइल अपलोड करें। KP Story to Video AI उसे दृश्यों में बाँटता है, मिलते-जुलते विज़ुअल बनाता है, हिंदी या अंग्रेज़ी में नैरेशन, सबटाइटल और संगीत जोड़ता है — और हर फ़्रेम को सुधारने के लिए एडिटर देता है।',
  },
  'cta.start': { en: 'Start Creating', hi: 'बनाना शुरू करें' },
  'cta.pricing': { en: 'See plans', hi: 'प्लान देखें' },
  'studio.title': { en: 'Story Studio', hi: 'स्टोरी स्टूडियो' },
  'studio.subtitle': {
    en: 'Write or upload your story, shape the scenes, pick a look and a voice.',
    hi: 'अपनी कहानी लिखें या अपलोड करें, दृश्य तय करें, स्टाइल और आवाज़ चुनें।',
  },
  'studio.step.story': { en: 'Story', hi: 'कहानी' },
  'studio.step.scenes': { en: 'Scenes', hi: 'दृश्य' },
  'studio.step.style': { en: 'Style & format', hi: 'स्टाइल और फ़ॉर्मैट' },
  'studio.step.voice': { en: 'Voice & sound', hi: 'आवाज़ और साउंड' },
  'studio.step.generate': { en: 'Generate', hi: 'जनरेट' },
  'studio.placeholder': {
    en: 'Once upon a time, in a small village by the river…\n\nPaste or type your story here. Separate scenes with blank lines for the best results.',
    hi: 'एक समय की बात है, नदी किनारे एक छोटे से गाँव में…\n\nअपनी कहानी यहाँ पेस्ट करें या लिखें। बेहतर परिणाम के लिए दृश्यों के बीच खाली पंक्ति छोड़ें।',
  },
  'studio.upload': { en: 'Upload TXT / DOCX', hi: 'TXT / DOCX अपलोड करें' },
  'studio.sample': { en: 'Try a sample story', hi: 'नमूना कहानी आज़माएँ' },
  'studio.analyze': { en: 'Split into scenes', hi: 'दृश्यों में बाँटें' },
  'studio.save': { en: 'Save draft', hi: 'ड्राफ़्ट सेव करें' },
  'studio.generate': { en: 'Generate Video', hi: 'वीडियो जनरेट करें' },
  'projects.title': { en: 'My Projects', hi: 'मेरे प्रोजेक्ट' },
  'pricing.title': {
    en: 'Simple plans for every storyteller',
    hi: 'हर कहानीकार के लिए आसान प्लान',
  },
  'login.title': { en: 'Welcome back, storyteller', hi: 'फिर से स्वागत है, कहानीकार' },
} satisfies Record<string, Record<Lang, string>>

export type DictKey = keyof typeof dict

type I18nValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: DictKey) => string
}

const I18nContext = React.createContext<I18nValue | null>(null)
const STORAGE_KEY = 'kp-lang'

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>('en')

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'hi' || stored === 'en') setLangState(stored)
  }, [])

  React.useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = React.useMemo<I18nValue>(
    () => ({
      lang,
      setLang: (next) => {
        setLangState(next)
        window.localStorage.setItem(STORAGE_KEY, next)
      },
      t: (key) => dict[key][lang],
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = React.useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
