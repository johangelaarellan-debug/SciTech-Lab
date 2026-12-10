export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  rtl?: boolean;
}

export const WORLD_LANGUAGES: LanguageOption[] = [
  { code: 'es', name: 'Español', nativeName: 'Español' },
  { code: 'en', name: 'Inglés', nativeName: 'English' },
  { code: 'fr', name: 'Francés', nativeName: 'Français' },
  { code: 'pt', name: 'Portugués', nativeName: 'Português' },
  { code: 'de', name: 'Alemán', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italiano', nativeName: 'Italiano' },
  { code: 'zh', name: 'Chino (Simplificado)', nativeName: '简体中文' },
  { code: 'zh-TW', name: 'Chino (Tradicional)', nativeName: '繁體中文' },
  { code: 'ja', name: 'Japonés', nativeName: '日本語' },
  { code: 'ko', name: 'Coreano', nativeName: '한국어' },
  { code: 'ar', name: 'Árabe', nativeName: 'العربية', rtl: true },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ru', name: 'Ruso', nativeName: 'Русский' },
  { code: 'nl', name: 'Neerlandés', nativeName: 'Nederlands' },
  { code: 'pl', name: 'Polaco', nativeName: 'Polski' },
  { code: 'tr', name: 'Turco', nativeName: 'Türkçe' },
  { code: 'vi', name: 'Vietnamita', nativeName: 'Tiếng Việt' },
  { code: 'th', name: 'Tailandés', nativeName: 'ไทย' },
  { code: 'id', name: 'Indonesio', nativeName: 'Bahasa Indonesia' },
  { code: 'uk', name: 'Ucraniano', nativeName: 'Українська' },
  { code: 'he', name: 'Hebreo', nativeName: 'עברית', rtl: true },
  { code: 'fa', name: 'Persa', nativeName: 'فارسی', rtl: true },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', rtl: true },
  { code: 'bn', name: 'Bengalí', nativeName: 'বাংলা' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'sv', name: 'Sueco', nativeName: 'Svenska' },
  { code: 'no', name: 'Noruego', nativeName: 'Norsk' },
  { code: 'da', name: 'Danés', nativeName: 'Dansk' },
  { code: 'fi', name: 'Finés', nativeName: 'Suomi' },
  { code: 'el', name: 'Griego', nativeName: 'Ελληνικά' },
  { code: 'cs', name: 'Checo', nativeName: 'Čeština' },
  { code: 'ro', name: 'Rumano', nativeName: 'Română' },
  { code: 'hu', name: 'Húngaro', nativeName: 'Magyar' },
  { code: 'ca', name: 'Catalán', nativeName: 'Català' },
  { code: 'eu', name: 'Euskera', nativeName: 'Euskara' },
  { code: 'gl', name: 'Gallego', nativeName: 'Galego' },
  { code: 'qu', name: 'Quechua', nativeName: 'Runasimi' },
  { code: 'gn', name: 'Guaraní', nativeName: "Avañe'ẽ" },
  { code: 'sw', name: 'Suajili', nativeName: 'Kiswahili' },
  { code: 'tl', name: 'Tagalo / Filipino', nativeName: 'Tagalog' },
];

export const DEFAULT_LANGUAGE: LanguageOption = WORLD_LANGUAGES[0];

const RTL_HINTS = ['ar', 'he', 'fa', 'ur', 'árabe', 'hebreo', 'persa', 'urdu', 'arabic', 'hebrew'];

export function isLikelyRtl(codeOrName: string): boolean {
  const lower = codeOrName.toLowerCase();
  return RTL_HINTS.some((hint) => lower === hint || lower.includes(hint));
}
