import { useState, FormEvent } from 'react';
import { Calendar, User, Clock, Check, Plus, AlertCircle, Sparkles } from 'lucide-react';
import { TrainingSession } from '../types';
import { generateTrainingSessions } from '../data';

interface TrainingCalendarProps {
  studentPoints: number;
  onEarnPoints: (points: number, reason: string) => void;
}

export default function TrainingCalendar({ studentPoints, onEarnPoints }: TrainingCalendarProps) {
  const [sessions, setSessions] = useState<TrainingSession[]>(generateTrainingSessions());
  const [filterType, setFilterType] = useState<string>('All');
  
  // Custom practice creator states
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [customTitle, setCustomTitle] = useState<string>('');
  const [customTime, setCustomTime] = useState<string>('15:00 - 16:30');
  const [customDate, setCustomDate] = useState<string>('2026-05-29'); // default tomorrow
  const [customMoveType, setCustomMoveType] = useState<'Power Move Intensive' | 'Power Move Basics' | 'Open Practice' | 'Solo Workout'>('Solo Workout');

  // Book/Register for session
  const handleToggleEnroll = (id: string) => {
    setSessions(prev =>
      prev.map(session => {
        if (session.id === id) {
          const newEnrolledState = !session.isEnrolled;
          const participantDiff = newEnrolledState ? 1 : -1;
          
          if (newEnrolledState) {
            onEarnPoints(session.pointsReward, `Запись на тренировку "${session.title}" (Баланс баллов пополнен!)`);
          } else {
            onEarnPoints(-session.pointsReward, `Отмена записи на тренировку "${session.title}"`);
          }
          
          return {
            ...session,
            isEnrolled: newEnrolledState,
            enrolledStudentsCount: session.enrolledStudentsCount + participantDiff
          };
        }
        return session;
      })
    );
  };

  // Create customized solo practice
  const handleCreatePractice = (e: FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;

    const newSession: TrainingSession = {
      id: `custom_${Date.now()}`,
      title: `⚡ [Личная] ${customTitle}`,
      time: customTime,
      date: customDate,
      trainer: 'Самостоятельно',
      type: 'Solo Workout',
      capacity: 1,
      enrolledStudentsCount: 1,
      isEnrolled: true,
      pointsReward: 15
    };

    setSessions(prev => [newSession, ...prev]);
    onEarnPoints(15, `Создание индивидуальной тренировки: "${customTitle}"`);
    setCustomTitle('');
    setShowAddModal(false);
  };

  // Group events by Relative Dates
  const todayStr = '2026-05-28';
  
  const formatDateLabel = (dateStr: string) => {
    if (dateStr === todayStr) return 'СЕГОДНЯ (28 Мая)';
    if (dateStr === '2026-05-29') return 'ЗАВТРА (29 Мая)';
    if (dateStr === '2026-05-30') return 'СУББОТА (30 Мая)';
    if (dateStr === '2026-05-31') return 'ВОСКРЕСЕНЬЕ (31 Мая)';
    
    // Fallback split readable
    const d = new Date(dateStr);
    return d.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'short' }).toUpperCase();
  };

  const filteredSessions = sessions.filter(s => {
    if (filterType === 'All') return true;
    if (filterType === 'PowerMove') return s.type.includes('Power Move');
    if (filterType === 'Solo') return s.type === 'Solo Workout';
    if (filterType === 'Practice') return s.type === 'Open Practice';
    return true;
  });

  // Unique dates present
  const uniqueDates = Array.from(new Set(filteredSessions.map(s => s.date))).sort() as string[];

  return (
    <div id="training-calendar-view" className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-lime-400" />
            Интерактивный Календарь Бумбокс
          </h2>
          <p className="text-slate-400 text-sm mt-0.5">Управляй своими тренировками и получай баллы опыта за посещения</p>
        </div>

        {/* Action Buttons */}
        <button
          onClick={() => setShowAddModal(!showAddModal)}
          className="flex items-center gap-1.5 bg-lime-500 hover:bg-lime-600 text-slate-950 px-4 py-2 rounded-xl font-bold text-xs font-mono tracking-wide transition-all transform hover:scale-[1.02] cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" /> ЗАПЛАНЯТЬ ТРЕНИРОВКУ
        </button>
      </div>

      {/* Solo practice creation panel overlay */}
      {showAddModal && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center text-sm font-bold font-mono text-lime-400">
            <span className="flex items-center gap-1"><Sparkles className="w-4 h-4" /> Настройка новой личной тренировки</span>
            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white font-sans text-xs">× Закрыть</button>
          </div>
          <form onSubmit={handleCreatePractice} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="text-slate-400 text-xs font-mono block mb-1">Фокус тренировки (Элемент)</label>
              <input
                type="text"
                placeholder="Напр. 40 кругов гелика"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-sm p-2 rounded-lg text-white font-mono focus:border-lime-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="text-slate-400 text-xs font-mono block mb-1">День</label>
              <input
                type="date"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-sm p-2 rounded-lg text-white font-mono focus:border-lime-500"
              />
            </div>
            <div>
              <label className="text-slate-400 text-xs font-mono block mb-1">Время</label>
              <input
                type="text"
                placeholder="15:00 - 16:30"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-sm p-2 rounded-lg text-white font-mono focus:border-lime-500"
              />
            </div>
            <button
              type="submit"
              className="bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold p-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all"
            >
              Добавить в план (+15 баллов)
            </button>
          </form>
        </div>
      )}

      {/* Calendar Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800/80 pb-3">
        {[
          { id: 'All', label: 'Все тренировки' },
          { id: 'PowerMove', label: '🔥 Только Power Move' },
          { id: 'Practice', label: '🎒 Джемы / Практики' },
          { id: 'Solo', label: '🛡️ Личные тренировки' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`py-1.5 px-3.5 rounded-full text-xs font-mono tracking-wide transition-all ${
              filterType === tab.id
                ? 'bg-slate-800 border border-lime-500/50 text-lime-400 font-bold'
                : 'bg-slate-950 text-slate-400 border border-slate-900 hover:border-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {uniqueDates.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 bg-slate-950/40 rounded-2xl border border-slate-800">
          <AlertCircle className="w-10 h-10 text-slate-600 mb-2" />
          <p className="text-slate-400 font-mono text-sm">Нет классов, подходящих под данный фильтр.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {uniqueDates.map(date => {
            const dateSessions = filteredSessions.filter(s => s.date === date);
            return (
              <div key={date} className="space-y-3">
                {/* Date Header */}
                <h3 className="text-xs font-mono font-bold tracking-widest text-slate-500 border-l-2 border-lime-500 pl-2.5">
                  {formatDateLabel(date)}
                </h3>

                {/* Training List grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dateSessions.map(session => (
                    <div
                      key={session.id}
                      className={`relative border rounded-2xl p-5 transition-all flex flex-col justify-between ${
                        session.isEnrolled
                          ? 'bg-slate-900/90 border-lime-500/40 shadow-[0_0_15px_rgba(132,204,22,0.05)]'
                          : 'bg-slate-950 border-slate-800/80 hover:bg-slate-900/30'
                      }`}
                    >
                      {/* Session Top information */}
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider py-0.5 px-2 rounded-full ${
                            session.type === 'Solo Workout'
                              ? 'bg-blue-950 text-blue-300 border border-blue-800/40'
                              : session.type === 'Open Practice'
                              ? 'bg-purple-950 text-purple-300 border border-purple-800/40'
                              : 'bg-amber-950 text-amber-300 border border-amber-800/40'
                          }`}>
                            {session.type}
                          </span>
                          
                          <span className="text-lime-400 font-mono font-bold text-xs">
                            +{session.pointsReward} баллов
                          </span>
                        </div>

                        <h4 className="text-white font-sans font-bold text-base mt-2.5 leading-snug">
                          {session.title}
                        </h4>

                        <div className="mt-3 grid grid-cols-2 gap-y-1.5 text-xs text-slate-400 font-mono">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span>{session.time}</span>
                          </div>
                          
                          <div className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span className="truncate">{session.trainer}</span>
                          </div>
                        </div>
                      </div>

                      {/* Footer actions and capacity indicators */}
                      <div className="mt-5 pt-3 border-t border-slate-900 flex justify-between items-center">
                        <span className="text-[11px] font-mono text-slate-500">
                          Занято: <b className="text-slate-300">{session.enrolledStudentsCount}</b> / {session.capacity} учеников
                        </span>

                        <button
                          onClick={() => handleToggleEnroll(session.id)}
                          className={`py-1.5 px-4 rounded-xl text-xs font-mono font-bold tracking-wide transition-all uppercase cursor-pointer flex items-center gap-1 ${
                            session.isEnrolled
                              ? 'bg-lime-950/80 hover:bg-red-950 hover:text-red-400 text-lime-400 border border-lime-500/30'
                              : session.enrolledStudentsCount >= session.capacity
                              ? 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                          }`}
                          disabled={!session.isEnrolled && session.enrolledStudentsCount >= session.capacity}
                        >
                          {session.isEnrolled ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-lime-400" /> Вы записаны
                            </>
                          ) : session.enrolledStudentsCount >= session.capacity ? (
                            'Мест нет'
                          ) : (
                            'Записаться'
                          )}
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
