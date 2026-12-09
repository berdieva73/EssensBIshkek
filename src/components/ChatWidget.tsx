import { MessageSquare, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

interface ChatWidgetProps {
  lang: Lang;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export function ChatWidget({ lang, open, onOpenChange }: ChatWidgetProps) {
  const t = TRANSLATIONS[lang].chat;
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: t.welcome },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  // Update initial greeting if user hasn't sent any messages yet and switches language
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'model') {
        return [{ role: 'model', text: t.welcome }];
      }
      return prev;
    });
  }, [t.welcome]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setError('');
    const nextHistory = [...messages];
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
          lang,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || t.errorFallback);
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.reply as string }]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.errorFallback);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <section
          aria-label={t.title}
          className="w-[min(370px,calc(100vw-2rem))] h-[490px] max-h-[82vh] bg-white rounded-2xl shadow-2xl border border-[#002E5D]/20 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#002E5D] text-white flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold truncate">{t.title}</h3>
              <p className="text-[11px] text-[#E2ECF5] truncate">{t.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label={t.close}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#EFF5FA]/55">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[84%] px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#002E5D] text-white'
                      : 'bg-white text-[#111827] border border-[#002E5D]/10'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {t.starters.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="px-3 py-1.5 text-xs bg-white border border-[#002E5D]/15 hover:border-[#002E5D] text-[#002E5D] rounded-lg transition-colors text-left cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2 rounded-xl text-xs bg-white text-[#64748B] border border-[#002E5D]/10">
                  {t.thinking}
                </div>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="text-xs text-[#DC0069] bg-white px-3 py-2 rounded-lg border border-[#DC0069]/25"
              >
                {error}
              </p>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white border-t border-[#002E5D]/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              disabled={loading}
              className="flex-1 px-3 py-2 text-xs sm:text-sm bg-[#EFF5FA]/60 border border-[#002E5D]/15 rounded-lg focus:outline-none focus:border-[#002E5D]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.send}
              className="p-2.5 bg-[#002E5D] hover:bg-[#002145] disabled:opacity-45 text-white rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#DC0069] hover:bg-[#B80058] text-white text-sm font-semibold rounded-xl shadow-[0_10px_28px_rgba(220,0,105,0.35)] ring-2 ring-white transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>{t.buttonLabel}</span>
        </button>
      )}
    </div>
  );
}
