import { useState, useEffect, FormEvent } from 'react';
import { INITIAL_STUDENTS, INITIAL_TASKS, INITIAL_ACHIEVEMENTS } from './data';
import { Student, Task, Achievement } from './types';
import { Frame, Flame, Award, Sliders, Trophy, Calendar, Sparkles, Plus, CheckCircle, Circle, Play, ShieldAlert, GraduationCap, AudioLines } from 'lucide-react';
import MusicBeatsPlayer from './components/MusicBeatsPlayer';
import TrainingCalendar from './components/TrainingCalendar';
import TutorialsView from './components/TutorialsView';
import RatingsView from './components/RatingsView';
import AICoach from './components/AICoach';

export default function App() {
  // Sync state with localStorage for professional grade offline persistence
  const [students, setStudents] = useState<Student[]>(() => {
    const local = localStorage.getItem('boombox_students_v3');
    return local ? JSON.parse(local) : INITIAL_STUDENTS;
  });

  const [activeStudentId, setActiveStudentId] = useState<string>(() => {
    const localActive = localStorage.getItem('boombox_active_id');
    return localActive || INITIAL_STUDENTS[0].id;
  });

  const [activeTab, setActiveTab] = useState<string>('profile');
  
  // Custom account creation states
  const [showCreateAccount, setShowCreateAccount] = useState<boolean>(false);
  const [newNick, setNewNick] = useState<string>('');
  const [newRealName, setNewRealName] = useState<string>('');
  const [newLevel, setNewLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Pro'>('Beginner');
  const [newFocus, setNewFocus] = useState<string>('Windmill (Гелик)');

  // Feed message alerts (Toast-like feedback)
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('boombox_students_v3', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('boombox_active_id', activeStudentId);
  }, [activeStudentId]);

  const activeStudent = students.find(s => s.id === activeStudentId) || students[0];

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Give rating points & levels progression helper
  const handleEarnPoints = (amount: number, reason: string) => {
    setStudents(prev =>
      prev.map(stud => {
        if (stud.id === activeStudentId) {
          const updatedPoints = Math.max(0, stud.points + amount);
          
          // Re-evaluate Level milestones automatically based on points thresholds
          let calculatedLevel = stud.level;
          if (updatedPoints >= 1500) {
            calculatedLevel = 'Pro';
          } else if (updatedPoints >= 1000) {
            calculatedLevel = 'Advanced';
          } else if (updatedPoints >= 500) {
            calculatedLevel = 'Intermediate';
          } else {
            calculatedLevel = 'Beginner';
          }

          // Trigger cute alert if level advanced
          if (calculatedLevel !== stud.level && amount > 0) {
            triggerToast(`🎉 КРУТОЙ РОСТ! Ты поднялся до уровня ${calculatedLevel}!`);
          } else {
            triggerToast(`🔥 +${amount} XP: ${reason}`);
          }

          return {
            ...stud,
            points: updatedPoints,
            level: calculatedLevel
          };
        }
        return stud;
      })
    );
  };

  // Add custom element homework/task
  const [customHomeworkTitle, setCustomHomeworkTitle] = useState<string>('');
  const [customHomeworkReward, setCustomHomeworkReward] = useState<number>(50);
  const [customHomeworkCategory, setCustomHomeworkCategory] = useState<any>('Windmill');

  const handleAddCustomTask = (e: FormEvent) => {
    e.preventDefault();
    if (!customHomeworkTitle.trim()) return;

    const newTask: Task = {
      id: `task_${Date.now()}`,
      title: customHomeworkTitle,
      description: 'Самостоятельное задание по отработке силового вращения Power Move.',
      completed: false,
      points: customHomeworkReward,
      category: customHomeworkCategory,
      difficulty: 'Beginner'
    };

    setStudents(prev =>
      prev.map(stud => {
        if (stud.id === activeStudentId) {
          return {
            ...stud,
            tasks: [newTask, ...stud.tasks]
          };
        }
        return stud;
      })
    );

    setCustomHomeworkTitle('');
    triggerToast(`📝 Задание "${newTask.title}" добавлено в твой тренировочный лог!`);
  };

  // Toggle completion of preloaded task items
  const handleToggleTask = (taskId: string) => {
    setStudents(prev =>
      prev.map(stud => {
        if (stud.id === activeStudentId) {
          let xpEarned = 0;
          let completedDiff = 0;
          
          const updatedTasks = stud.tasks.map(t => {
            if (t.id === taskId) {
              const nextState = !t.completed;
              completedDiff = nextState ? 1 : -1;
              xpEarned = nextState ? t.points : -t.points;
              return { ...t, completed: nextState };
            }
            return t;
          });

          // Check and sync achievement progressions
          const updatedAchievements = stud.achievements.map(ach => {
            if (ach.targetType === 'score_1000') {
              const currentProgress = Math.min(100, Math.round(((stud.points + xpEarned) / 1000) * 100));
              const becameUnlocked = currentProgress >= 100 && !ach.unlocked;
              if (becameUnlocked) {
                xpEarned += ach.pointsValue;
              }
              return {
                ...ach,
                progress: currentProgress,
                unlocked: currentProgress >= 100,
                unlockedAt: becameUnlocked ? new Date().toISOString().split('T')[0] : ach.unlockedAt
              };
            }
            return ach;
          });

          if (xpEarned !== 0) {
            triggerToast(xpEarned > 0 
              ? `🏆 Задание выполнено! Начислено +${xpEarned} баллов!` 
              : `Отмена выполнения. Изъято ${Math.abs(xpEarned)} баллов.`
            );
          }

          return {
            ...stud,
            completedTasksCount: Math.max(0, stud.completedTasksCount + completedDiff),
            points: Math.max(0, stud.points + xpEarned),
            tasks: updatedTasks,
            achievements: updatedAchievements
          };
        }
        return stud;
      })
    );
  };

  // Student profile builder
  const handleCreateStudentAccount = (e: FormEvent) => {
    e.preventDefault();
    if (!newNick.trim()) return;

    const newStudent: Student = {
      id: `student_${Date.now()}`,
      nickname: `B-Boy ${newNick}`,
      realName: newRealName || 'Имя не указано',
      level: newLevel,
      points: newLevel === 'Pro' ? 1500 : newLevel === 'Advanced' ? 1000 : newLevel === 'Intermediate' ? 500 : 100,
      completedTasksCount: 0,
      avatarSeed: `char${Math.floor(Math.random() * 8) + 5}`,
      focusElement: newFocus,
      joinDate: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
      tasks: INITIAL_TASKS,
      achievements: INITIAL_ACHIEVEMENTS
    };

    setStudents(prev => [...prev, newStudent]);
    setActiveStudentId(newStudent.id);
    setNewNick('');
    setNewRealName('');
    setShowCreateAccount(false);
    triggerToast(`🎩 Добро пожаловать бойцу ${newStudent.nickname} в студию Бумбокс!`);
  };

  return (
    <div id="boombox-main-app" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative antialiased leading-none selection:bg-lime-500 selection:text-slate-950">
      
      {/* Alert Banner / Toast feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border-2 border-lime-500 text-lime-400 py-3.5 px-6 rounded-2xl shadow-2xl flex items-center gap-3 font-mono text-xs font-bold uppercase transition-all animate-bounce">
          <Flame className="w-4 h-4 text-lime-400 fill-current animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Branding Upper Header */}
      <header className="bg-slate-950 border-b border-slate-900 sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-lime-500 rounded-2xl flex items-center justify-center p-1.5 shadow-[0_4px_24px_rgba(132,204,22,0.15)] select-none">
              {/* Retro music grid launcher logo visual representation */}
              <div className="grid grid-cols-2 gap-1 w-full h-full">
                <div className="bg-slate-950 rounded-md"></div>
                <div className="bg-slate-950 rounded-md"></div>
                <div className="bg-slate-950 rounded-md"></div>
                <div className="bg-lime-400 rounded-md animate-pulse"></div>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold uppercase font-sans tracking-tighter text-white flex items-center gap-1.5">
                БОКС БУМБОКС
                <span className="text-lime-400 font-mono text-xs font-semibold px-2 py-0.5 bg-slate-900 rounded-full border border-slate-800">POWER MOVE HUD</span>
              </h1>
              <span className="text-slate-500 text-[10px] uppercase font-mono tracking-widest block mt-0.5">Школа Брейк-Данса • Тренируй Силу Вращения</span>
            </div>
          </div>

          {/* Active Profile Swapper & Generator */}
          <div className="flex items-center gap-3 select-none">
            
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 flex items-center gap-3">
              <span className="text-slate-500 text-[10px] font-mono uppercase tracking-widest hidden sm:inline">Тренируешься как:</span>
              
              <select
                value={activeStudentId}
                onChange={(e) => setActiveStudentId(e.target.value)}
                className="bg-slate-950 text-white font-mono text-xs font-bold py-1.5 px-3 rounded-lg border border-slate-800 focus:outline-none focus:border-lime-500"
              >
                {students.map(stud => (
                  <option key={stud.id} value={stud.id}>
                    {stud.nickname} ({stud.level}) — {stud.points} XP
                  </option>
                ))}
              </select>

              <button
                onClick={() => setShowCreateAccount(!showCreateAccount)}
                className="bg-slate-800 hover:bg-slate-700 text-lime-400 text-xs font-bold py-1.5 px-3 rounded-lg font-mono flex items-center gap-1 transition-all"
                title="Добавить нового ученика"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" /> НОВЫЙ
              </button>
            </div>

          </div>

        </div>
      </header>

      {/* Account Creation Modal Section overlay */}
      {showCreateAccount && (
        <div className="bg-slate-900 border-b border-lime-500/20 px-6 py-6 animate-fadeIn">
          <div className="max-w-3xl mx-auto space-y-4">
            <h3 className="text-sm font-bold font-mono text-lime-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> РЕГИСТРАЦИЯ УЧЕНИКА В СЕТЕВУЮ КАРТУ БУМБОКСА
            </h3>
            
            <form onSubmit={handleCreateStudentAccount} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <label className="text-slate-400 text-[10px] font-mono uppercase block mb-1">Никнейм (без B-Boy/B-Girl)</label>
                <input
                  type="text"
                  placeholder="Напр. WindmillMaster"
                  value={newNick}
                  onChange={(e) => setNewNick(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs p-2.5 rounded-lg text-white font-mono focus:border-lime-500"
                  required
                />
              </div>
              
              <div>
                <label className="text-slate-400 text-[10px] font-mono uppercase block mb-1">Фокус в Power Move</label>
                <input
                  type="text"
                  placeholder="Флай и Свайпы"
                  value={newFocus}
                  onChange={(e) => setNewFocus(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs p-2.5 rounded-lg text-white font-mono focus:border-lime-500"
                />
              </div>

              <div>
                <label className="text-slate-400 text-[10px] font-mono uppercase block mb-1">Начальный Стаж</label>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs p-2.5 rounded-lg text-white font-mono focus:border-lime-500"
                >
                  <option value="Beginner">Beginner (Новичок)</option>
                  <option value="Intermediate">Intermediate (Средний)</option>
                  <option value="Advanced">Advanced (Профи)</option>
                </select>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-lime-500 hover:bg-lime-400 text-slate-950 font-extrabold p-2.5 rounded-lg text-xs font-mono uppercase transition-all text-center"
                >
                  Создать бойца
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateAccount(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-lg text-xs font-mono"
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Primary Dashboard Navigation Tabs Layout */}
      <nav className="bg-slate-950 border-b border-slate-900 px-6 select-none overflow-x-auto">
        <div className="max-w-7xl mx-auto flex gap-1.5 scrollbar-none py-1.5">
          {[
            { id: 'profile', label: '🎚️ Личный Дневник / Профиль' },
            { id: 'calendar', label: '📅 Расписание & Календарь' },
            { id: 'music', label: '📻 Генератор Трековых Битва' },
            { id: 'tutorials', label: '📖 Обучалки & Видео' },
            { id: 'ratings', label: '🏆 Таблица Лидеров Рейтинги' },
            { id: 'coach', label: '🤖 AI Наставник Coach' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2.5 px-4 rounded-xl text-xs font-mono font-bold uppercase transition-all shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-slate-900 border border-lime-500/50 text-lime-400 font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Container Content */}
      <main className="flex-1 px-6 py-8 max-w-7xl mx-auto w-full relative">
        
        {/* Profile / Student Personal log */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            
            {/* Left Box: Student card */}
            <div className="lg:col-span-4 bg-slate-950 border border-slate-900 rounded-2xl p-6 space-y-6">
              
              {/* Card Title */}
              <div className="flex flex-col items-center text-center border-b border-slate-904 pb-5">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-lime-500 to-blue-600 flex items-center justify-center text-slate-950 text-2xl font-black shadow-lg relative select-none">
                  {activeStudent.nickname.slice(6, 7) || 'B'}
                  <div className="absolute -bottom-1 -right-1 bg-slate-950 border border-lime-500 p-1 rounded-full">
                    <Flame className="w-3.5 h-3.5 text-lime-400 fill-current" />
                  </div>
                </div>

                <h2 className="text-xl font-bold font-sans tracking-tight text-white mt-4">
                  {activeStudent.nickname}
                </h2>
                <span className="text-xs font-mono text-slate-500">Ученик с {activeStudent.joinDate}</span>
                
                <div className="mt-4 flex gap-1.5 flex-wrap justify-center font-mono">
                  <span className="bg-lime-950/40 text-lime-400 border border-lime-500/20 text-[10px] font-bold uppercase py-0.5 px-3 rounded-full">
                    Уровень: {activeStudent.level}
                  </span>
                  
                  <span className="bg-slate-900 text-slate-300 border border-slate-800 text-[10px] font-bold uppercase py-0.5 px-3 rounded-full">
                    Focus: {activeStudent.focusElement}
                  </span>
                </div>
              </div>

              {/* XP Stat box widget */}
              <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 space-y-4">
                <div className="flex justify-between items-baseline font-mono text-xs">
                  <span className="text-slate-400">БАЛЛЫ ОПЫТА (XP)</span>
                  <span className="text-lime-400 font-bold text-base">{activeStudent.points} XP</span>
                </div>
                
                {/* Level Up Progress bar visualizer */}
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-lime-500 transition-all duration-500"
                      style={{ width: `${Math.min(100, (activeStudent.points % 500) / 5)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>До нов. уровня: {500 - (activeStudent.points % 500)} XP</span>
                    <span>Лимит {Math.floor(activeStudent.points / 500 + 1) * 500} XP</span>
                  </div>
                </div>
              </div>

              {/* Achievements sidebar section */}
              <div className="space-y-3">
                <span className="text-slate-400 text-xs font-mono uppercase block pl-1">🏆 ДОСТИЖЕНИЯ (ACHIEVEMENTS)</span>
                <div className="space-y-2">
                  {activeStudent.achievements.map((ach) => (
                    <div
                      key={ach.id}
                      className={`flex gap-3.5 items-center p-3 rounded-xl border transition-all ${
                        ach.unlocked
                          ? 'bg-gradient-to-r from-lime-950/10 to-transparent border-lime-500/20 text-white'
                          : 'bg-slate-950 border-slate-900 text-slate-500'
                      }`}
                    >
                      <div className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center border ${
                        ach.unlocked ? 'bg-lime-500/10 border-lime-500/30 text-lime-400' : 'bg-slate-900 border-slate-800 text-slate-600'
                      }`}>
                        <Award className="w-5 h-5" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline gap-1">
                          <h4 className={`text-xs font-bold leading-tight ${ach.unlocked ? 'text-white font-sans' : 'text-slate-500 font-sans'}`}>
                            {ach.title}
                          </h4>
                          {ach.unlocked && (
                            <span className="text-[8px] font-bold font-mono text-lime-400 shrink-0 uppercase">РАЗБЛОКОВАНО</span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 leading-tight mt-0.5 truncate">{ach.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Box: Homework, target elements scheduler lists */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Homework title block */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-900 pb-4">
                <div>
                  <h3 className="text-xl font-bold font-sans text-white uppercase tracking-tight flex items-center gap-1.5">
                    <GraduationCap className="w-5.5 h-5.5 text-lime-400" />
                    Твои Задания & Домашняя работа
                  </h3>
                  <p className="text-slate-400 text-xs mt-0.5">Выполняй задания тренера для получения очков рейтинга и прокачки уровня</p>
                </div>
                
                <span className="bg-slate-900 border border-slate-800 py-1.5 px-3 rounded-xl text-xs font-mono font-bold text-slate-300">
                  Выполнено: <b className="text-lime-400">{activeStudent.completedTasksCount}</b> из {activeStudent.tasks.length} замахов
                </span>
              </div>

              {/* Task adding form widget */}
              <div className="bg-slate-950/60 p-4 border border-slate-900 rounded-2xl">
                <form onSubmit={handleAddCustomTask} className="flex flex-col sm:flex-row gap-3 items-end">
                  <div className="flex-1 w-full">
                    <label className="text-slate-400 text-[10px] font-mono uppercase block mb-1.5">ДОБАВИТЬ СВОЮ ЦЕЛЬ / ДОМАШКУ НА СЕГОДНЯ</label>
                    <input
                      type="text"
                      placeholder="Напр. Сделать 20 попыток связки Флай -> Гелик без падения"
                      value={customHomeworkTitle}
                      onChange={(e) => setCustomHomeworkTitle(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-sans text-white focus:border-lime-500 focus:outline-none"
                      required
                    />
                  </div>
                  
                  <div className="w-full sm:w-40">
                    <label className="text-slate-400 text-[10px] font-mono uppercase block mb-1.5">Элемент</label>
                    <select
                      value={customHomeworkCategory}
                      onChange={(e) => setCustomHomeworkCategory(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs font-mono text-white"
                    >
                      <option value="Windmill">Гелик (Windmill)</option>
                      <option value="Flare">Флай (Flare)</option>
                      <option value="Headspin">Хедспин (Headspin)</option>
                      <option value="Swipe">Свайп (Swipe)</option>
                      <option value="Airflare">Эйрфлай (Airflare)</option>
                      <option value="General">Подкачка / General</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-lime-400 border border-slate-700 py-2.5 px-4 rounded-xl text-xs font-mono font-bold uppercase transition-all shrink-0"
                  >
                    Записать цель
                  </button>
                </form>
              </div>

              {/* Active Tasks Grid */}
              <div className="space-y-3">
                {activeStudent.tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => handleToggleTask(task.id)}
                    className={`border rounded-2xl p-4.5 transition-all flex justify-between items-center gap-4 cursor-pointer select-none group ${
                      task.completed
                        ? 'bg-slate-900/40 border-slate-900 text-slate-500 opacity-60'
                        : 'bg-slate-950 border-slate-900 hover:bg-slate-900/20 text-slate-100 hover:border-slate-800'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="pt-0.5 shrink-0">
                        {task.completed ? (
                          <CheckCircle className="w-5.5 h-5.5 text-lime-500 fill-lime-500/10" />
                        ) : (
                          <Circle className="w-5.5 h-5.5 text-slate-600 group-hover:text-lime-400 transition-colors" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono font-bold text-slate-500 bg-slate-900 px-2 py-0.5 rounded-md uppercase border border-slate-800/60">
                            {task.category}
                          </span>
                          
                          <span className={`text-[10px] font-mono ${
                            task.completed ? 'text-slate-600' : 'text-lime-400 font-bold'
                          }`}>
                            +{task.points} XP
                          </span>
                        </div>

                        <h4 className={`font-sans font-bold text-sm md:text-base mt-2 transition-all leading-snug ${
                          task.completed ? 'line-through text-slate-600 text-normal' : 'text-white'
                        }`}>
                          {task.title}
                        </h4>
                        
                        <p className={`text-xs mt-1 leading-snug ${task.completed ? 'text-slate-600' : 'text-slate-400'}`}>
                          {task.description}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right text-xs font-mono hidden sm:block">
                      <span className={`py-1 px-2.5 rounded-lg border uppercase text-[10px] ${
                        task.completed ? 'bg-slate-900 border-slate-800 text-slate-500' : 'bg-slate-950 border-slate-800 text-slate-300'
                      }`}>
                        {task.difficulty}
                      </span>
                    </div>

                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

        {/* Trainings Interactive Calendar */}
        {activeTab === 'calendar' && (
          <div className="animate-fadeIn">
            <TrainingCalendar studentPoints={activeStudent.points} onEarnPoints={handleEarnPoints} />
          </div>
        )}

        {/* Practice Beats Synth Audio player */}
        {activeTab === 'music' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
                <AudioLines className="w-6 h-6 text-lime-400" />
                Синтезатор Брейкбита Бумбокс
              </h2>
              <p className="text-slate-400 text-sm mt-0.5">Встроенный синтезатор ударных. Запускай ритмы, меняй типы звука и управляй темпом (BPM) тренировки</p>
            </div>
            
            <MusicBeatsPlayer onEarnPoints={handleEarnPoints} />
          </div>
        )}

        {/* Tutorials Moveguides and Video Feed updates */}
        {activeTab === 'tutorials' && (
          <div className="animate-fadeIn">
            <TutorialsView studentNickname={activeStudent.nickname} onEarnPoints={handleEarnPoints} />
          </div>
        )}

        {/* Ranks Leaderboard system */}
        {activeTab === 'ratings' && (
          <div className="animate-fadeIn">
            <RatingsView students={students} currentStudentId={activeStudent.id} />
          </div>
        )}

        {/* AI Digital coaching */}
        {activeTab === 'coach' && (
          <div className="animate-fadeIn">
            <AICoach onEarnPoints={handleEarnPoints} />
          </div>
        )}

      </main>

      {/* Humble Footer */}
      <footer className="bg-slate-950 border-t border-slate-900/80 py-6 px-6 select-none mt-12 shrink-0 text-center font-mono text-[10px] text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <span>© 2026 Студия Брейк-данса БУМБОКС • Все права защищены. Направление Power Move.</span>
          <span className="text-slate-600 flex items-center gap-1.5 justify-center">
            Разработано во имя чистого хип-хопа на улицах ⚡ Peace & Unity!
          </span>
        </div>
      </footer>

    </div>
  );
}
