import { Check, Copy, ExternalLink, Instagram, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { formatKgs } from '../data/catalog';
import { Lang, TRANSLATIONS } from '../i18n/translations';

interface ClubModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

const SPONSOR_ID = '950159356';
const CONTACT_PHONE_DISPLAY = '+996 705 405 494';
const WHATSAPP_URL = 'https://wa.me/996705405494';
const INSTAGRAM_URL = 'https://instagram.com/essens_bussines';

export function ClubModal({ lang, open, onClose }: ClubModalProps) {
  const pack = TRANSLATIONS[lang];
  const t = pack.club;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(t.cities[0]);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopySponsor = async () => {
    try {
      await navigator.clipboard.writeText(SPONSOR_ID);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback if clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#002E5D]/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="club-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5 border border-[#002E5D]/10 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeBtn}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#EFF5FA] text-[#002E5D] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#15803D]/10 text-[#15803D] flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#002E5D]">
              {t.successTitle}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {t.successDesc} ({city}, {phone})
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="w-full py-3 bg-[#002E5D] text-white text-sm font-medium rounded-lg hover:bg-[#002145] cursor-pointer"
            >
              {t.closeBtn}
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#DC0069]">
                {t.eyebrow}
              </p>
              <h2
                id="club-title"
                className="font-display text-3xl font-semibold text-[#002E5D]"
              >
                {t.title}
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">{t.desc}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#EFF5FA] border border-[#002E5D]/15 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="block text-xs text-[#64748B]">{t.distLabel}</span>
                  <span className="text-xl font-bold tracking-wider text-[#002E5D] tabular-nums">
                    {SPONSOR_ID}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopySponsor}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-[#002E5D]/20 hover:border-[#002E5D] text-[#002E5D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#002E5D]/10 text-sm">
                <div>
                  <span className="block text-xs text-[#64748B]">{t.withoutReg}</span>
                  <span className="font-semibold text-[#475569] line-through tabular-nums">
                    {formatKgs(2930, pack.currency)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#DC0069] font-medium">
                    {t.withReg}
                  </span>
                  <span className="font-bold text-[#002E5D] tabular-nums">
                    {formatKgs(1758, pack.currency)}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href="https://www.essens.kg/registration.php"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#002E5D] hover:bg-[#002145] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                <span>{t.goReg}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#EFF5FA] hover:bg-[#E1ECF7] text-[#002E5D] text-xs font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#EFF5FA] hover:bg-[#E1ECF7] text-[#002E5D] text-xs font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5 text-[#DC0069]" aria-hidden="true" />
                <span>@essens_bussines</span>
              </a>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-[#EFF5FA]">
              <p className="text-xs font-medium text-[#475569]">{t.formIntro}</p>
              <input
                type="text"
                required
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#002E5D]/20 focus:outline-none focus:border-[#002E5D]"
              />
              <input
                type="tel"
                required
                placeholder={t.phonePlaceholder}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#002E5D]/20 focus:outline-none focus:border-[#002E5D]"
              />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#002E5D]/20 bg-white focus:outline-none focus:border-[#002E5D]"
              >
                {t.cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="w-full py-3 bg-[#DC0069] hover:bg-[#B80058] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                {t.submitBtn}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
