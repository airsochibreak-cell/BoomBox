import { useState, useMemo } from 'react';
import { Trophy, Flame, ChevronUp, Medal, Award, CheckCircle2 } from 'lucide-react';
import { Student } from '../types';

interface RatingsViewProps {
  students: Student[];
  currentStudentId: string;
}

type SortCriteria = 'points' | 'level' | 'tasks';

export default function RatingsView({ students, currentStudentId }: RatingsViewProps) {
  const [sortCriteria, setSortCriteria] = useState<SortCriteria>('points');

  // Order of student levels for sorting
  const levelOrder = { 'Pro': 4, 'Advanced': 3, 'Intermediate': 2, 'Beginner': 1 };

  // React memoized sorted student list based on criteria
  const sortedStudents = useMemo(() => {
    return [...students].sort((a, b) => {
      if (sortCriteria === 'points') {
        return b.points - a.points;
      } else if (sortCriteria === 'level') {
        return (levelOrder[b.level] || 0) - (levelOrder[a.level] || 0);
      } else {
        return b.completedTasksCount - a.completedTasksCount;
      }
    });
  }, [students, sortCriteria]);

  const getRankBadge = (rankIdx: number) => {
    if (rankIdx === 0) return <Medal className="w-5 h-5 text-yellow-500 fill-yellow-500/20" />;
    if (rankIdx === 1) return <Medal className="w-5 h-5 text-slate-300 fill-slate-300/20" />;
    if (rankIdx === 2) return <Medal className="w-5 h-5 text-amber-600 fill-amber-600/20" />;
    return <span className="text-slate-500 text-xs font-mono font-bold w-5 text-center">#{rankIdx + 1}</span>;
  };

  return (
    <div id="ratings-view-card" className="bg-slate-950 border border-slate-900 rounded-2xl p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            <Trophy className="w-5.5 h-5.5 text-yellow-500" />
            Бумбокс Crew: Система Рейтингов
          </h2>
          <p className="text-slate-400 text-xs mt-0.5">Внутренний рейтинг учеников школы. Выполняй задания и тренируйся для роста!</p>
        </div>

        {/* Sorting Toggles */}
        <div className="flex bg-slate-900/80 p-1 rounded-xl border border-slate-800 shrink-0">
          {[
            { id: 'points', label: 'По баллам (XP)' },
            { id: 'level', label: 'По уровню' },
            { id: 'tasks', label: 'Задания' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSortCriteria(tab.id as SortCriteria)}
              className={`py-1.5 px-3 rounded-lg text-xs font-mono transition-all uppercase cursor-pointer ${
                sortCriteria === tab.id
                  ? 'bg-lime-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard Crew entries */}
      <div className="space-y-2 border border-slate-900 rounded-xl overflow-hidden">
        
        {/* Table Head */}
        <div className="grid grid-cols-12 gap-2 bg-slate-900/50 py-3 px-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest border-b border-slate-900">
          <div className="col-span-1 text-center">Ранг</div>
          <div className="col-span-5 sm:col-span-6 pl-2">Ученик (Никнейм)</div>
          <div className="col-span-3 sm:col-span-2 text-center">Уровень</div>
          <div className="col-span-3 sm:col-span-3 text-right">Статистика</div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-slate-900">
          {sortedStudents.map((student, idx) => {
            const isSelf = student.id === currentStudentId;
            return (
              <div
                key={student.id}
                className={`grid grid-cols-12 gap-2 items-center py-3.5 px-4 transition-colors ${
                  isSelf
                    ? 'bg-lime-950/25 border-y border-lime-500/10 text-white'
                    : 'bg-transparent text-slate-300 hover:bg-slate-900/20'
                }`}
              >
                {/* Rank cell */}
                <div className="col-span-1 flex justify-center">
                  {getRankBadge(idx)}
                </div>

                {/* Nickname cell */}
                <div className="col-span-5 sm:col-span-6 flex items-center gap-3 pl-2">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm ${
                    isSelf ? 'bg-lime-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {student.nickname.slice(6, 7) || 'B'}
                  </div>
                  <div className="truncate">
                    <span className="font-bold text-sm block truncate tracking-wide flex items-center gap-1.5 text-white">
                      {student.nickname}
                      {isSelf && (
                        <span className="bg-lime-500 text-slate-950 text-[8px] font-extrabold font-mono py-0.5 px-1.5 rounded-full uppercase shrink-0">
                          ВЫ
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono italic block truncate">Focus: {student.focusElement}</span>
                  </div>
                </div>

                {/* Level Tag Column */}
                <div className="col-span-3 sm:col-span-2 text-center">
                  <span className={`text-[9px] font-mono tracking-wide font-bold uppercase py-0.5 px-2 rounded-full border ${
                    student.level === 'Pro' ? 'bg-purple-950 text-purple-300 border-purple-800/40' :
                    student.level === 'Advanced' ? 'bg-rose-950 text-rose-300 border-rose-800/40' :
                    student.level === 'Intermediate' ? 'bg-amber-950 text-amber-300 border-amber-800/40' :
                    'bg-slate-800 text-slate-300 border-slate-700/60'
                  }`}>
                    {student.level}
                  </span>
                </div>

                {/* Stats XP or Finished Tasks Column */}
                <div className="col-span-3 sm:col-span-3 text-right font-mono">
                  {sortCriteria === 'points' ? (
                    <div className="flex flex-col items-end">
                      <span className="text-lime-400 font-bold text-sm flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 fill-current" /> {student.points}
                      </span>
                      <span className="text-[9px] text-slate-500">очков баллов (XP)</span>
                    </div>
                  ) : sortCriteria === 'level' ? (
                    <div className="text-slate-300 text-xs">
                      {student.level === 'Pro' ? '🏅 Элита' : student.level === 'Advanced' ? '🔥 Продвинутый' : student.level === 'Intermediate' ? '⚡ Мастер' : '🌱 Любитель'}
                    </div>
                  ) : (
                    <div className="flex flex-col items-end">
                      <span className="text-white font-bold text-xs flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> {student.completedTasksCount}
                      </span>
                      <span className="text-[9px] text-slate-500">сдано тренеру</span>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
        
      </div>
    </div>
  );
}
