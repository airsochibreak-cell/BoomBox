import { useState, useEffect, useRef } from 'react';
import { Send, Zap, Loader2, Sparkles, MessageSquare, AlertTriangle, ShieldCheck } from 'lucide-react';
import { CoachMessage } from '../types';

interface AICoachProps {
  onEarnPoints: (points: number, reason: string) => void;
}

export default function AICoach({ onEarnPoints }: AICoachProps) {
  const [messages, setMessages] = useState<CoachMessage[]>([
    {
      id: 'init',
      sender: 'coach',
      text: 'Йоу, b-boy / b-girl! 💪 Я твой цифровой наставник школы брейкинга **Бумбокс**. Моя специализация — **Power Move** (силовые вращения: гелики, флаи, хедспины, свайпы и сложнейший эйрфлай). Спроси меня, как зайти на элемент, как исправить ошибку или попроси составить индивидуальную тренировку на сегодня! Погнали!',
      timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // Handle message send
  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: CoachMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });

      if (!response.ok) {
        throw new Error('Не удалось получить ответ от тренера');
      }

      const data = await response.json();
      
      const coachMsg: CoachMessage = {
        id: `c_${Date.now()}`,
        sender: 'coach',
        text: data.text || "Йоу! Случился сбой в бите. Давай заново!",
        timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, coachMsg]);
      
      // Earn points for consulting with the Guru AI Coach! (25 XP)
      onEarnPoints(25, `Консультация с AI Coach по тактике Power Move`);

    } catch (err: any) {
      console.error(err);
      const errMsg: CoachMessage = {
        id: `err_${Date.now()}`,
        sender: 'coach',
        text: '⚠️ Йоу! Похоже, у нас перебой на линии связи. Проверь свой интернет или попробуй спросить меня позже. Давай сделаем упор на общую подкачку пока!',
        timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestClick = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const SUGGESTIONS = [
    "Как сделать заход на гелик (windmill) стабильнее?",
    "Составь мне взрывную 15-минутную разминку для флая",
    "Зачем нужна защитная шапка (Spin-cap) при хедспине?",
    "Как тренировать махи для Air Flare?"
  ];

  return (
    <div id="ai-coach-card" className="bg-slate-950 border border-slate-900 rounded-2xl p-6 flex flex-col h-[520px] justify-between">
      
      {/* Coach Header info */}
      <div className="border-b border-slate-900 pb-4 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-lime-500 flex items-center justify-center font-black text-slate-900 text-base shadow-sm">
            AI
          </div>
          <div>
            <h3 className="text-white font-sans font-bold text-sm tracking-wide">B-Boy Coach GURU AI</h3>
            <span className="text-lime-400 font-mono text-[10px] uppercase flex items-center gap-1">
              ● ОНЛАЙН ТРЕНЕР • Бумбокс студия
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Режим: Power Move специалист</span>
        </div>
      </div>

      {/* Messages Feed View */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 scrollbar-thin">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-lime-500 text-slate-950 rounded-br-none font-medium'
                  : 'bg-slate-900 text-slate-200 rounded-bl-none border border-slate-800'
              }`}
            >
              {/* Parse nested markdown titles / lists simply */}
              <div className="space-y-1 select-text">
                {m.text.split('\n').map((line, idx) => {
                  if (line.trim().startsWith('**') || line.trim().startsWith('💪') || line.trim().startsWith('⭐') || line.trim().startsWith('🎯') || line.trim().startsWith('🔥')) {
                    return <p key={idx} className="font-bold text-white mt-2 font-sans">{line.replace(/\*\*/g, '')}</p>;
                  }
                  if (line.trim().startsWith('1.') || line.trim().startsWith('2.') || line.trim().startsWith('3.')) {
                    return <p key={idx} className="font-sans pl-2 text-slate-300">{line}</p>;
                  }
                  return <p key={idx} className="font-sans">{line}</p>;
                })}
              </div>
            </div>
            <span className="text-[9px] text-slate-500 font-mono mt-1 px-1">{m.timestamp}</span>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-slate-400 font-mono text-xs py-2">
            <Loader2 className="w-4 h-4 animate-spin text-lime-400" />
            <span>Тренер обдумывает траекторию вращения...</span>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Suggested chips & Input panel */}
      <div className="border-t border-slate-900 pt-4 space-y-3 shrink-0">
        
        {/* Suggestion Quick Chips */}
        {messages.length === 1 && (
          <div className="space-y-1.5">
            <span className="text-slate-500 text-[10px] font-mono uppercase tracking-widest pl-1">Быстрые вопросы тренеру</span>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestClick(s)}
                  disabled={isLoading}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10px] font-mono py-1 px-3 rounded-full border border-slate-800 hover:border-slate-700 transition-all text-left"
                >
                  ⚡ {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            placeholder="Спроси тренера о технике флая, гелика, свайпа..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-sans text-white placeholder-slate-500 focus:border-lime-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="bg-lime-500 hover:bg-lime-600 disabled:bg-slate-800 disabled:hover:bg-slate-800 disabled:text-slate-600 text-slate-950 px-4 py-2.5 rounded-xl transition-all font-bold cursor-pointer"
          >
            <Send className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>
      </div>

    </div>
  );
}
