import { useState, FormEvent } from 'react';
import { BookOpen, Video, ShieldAlert, Award, ChevronRight, Play, Heart, MessageSquare, Plus, Sparkles, AlertCircle } from 'lucide-react';
import { PowerMoveTutorial, VideoClip } from '../types';
import { POWER_MOVES_TUTORIALS, INITIAL_VIDEOS } from '../data';

interface TutorialsViewProps {
  onEarnPoints: (points: number, reason: string) => void;
  studentNickname: string;
}

export default function TutorialsView({ onEarnPoints, studentNickname }: TutorialsViewProps) {
  const [tutorials] = useState<PowerMoveTutorial[]>(POWER_MOVES_TUTORIALS);
  const [activeTutorial, setActiveTutorial] = useState<PowerMoveTutorial>(POWER_MOVES_TUTORIALS[0]);
  
  const [videos, setVideos] = useState<VideoClip[]>(INITIAL_VIDEOS);
  const [subTab, setSubTab] = useState<'tutorials' | 'videoFeed'>('tutorials');

  // New video post modal form
  const [showAddVideo, setShowAddVideo] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newMove, setNewMove] = useState<string>('Windmill');
  const [newUrl, setNewUrl] = useState<string>('');

  const handleAddVideo = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    // Use a high-quality relevant Unsplash sport image as a dummy frame
    const randomCovers = [
      'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80'
    ];
    const dummyCover = randomCovers[Math.floor(Math.random() * randomCovers.length)];

    const newVideo: VideoClip = {
      id: `v_${Date.now()}`,
      title: newTitle,
      studentNickname: studentNickname,
      moveName: newMove,
      videoUrl: newUrl.trim() || dummyCover,
      likes: 0,
      commentsCount: 0,
      dateAdded: new Date().toISOString().split('T')[0],
      isApprovedByTrainer: false // Needs review from B-Boy FastWave!
    };

    setVideos(prev => [newVideo, ...prev]);
    onEarnPoints(100, `Отправка видеоотчета на проверку: "${newTitle}"`);
    setNewTitle('');
    setNewUrl('');
    setShowAddVideo(false);
  };

  const handleLikeVideo = (id: string) => {
    setVideos(prev =>
      prev.map(v => {
        if (v.id === id) {
          return { ...v, likes: v.likes + 1 };
        }
        return v;
      })
    );
  };

  return (
    <div id="tutorials-video-container" className="space-y-6">
      
      {/* Upper Navigation Swapper */}
      <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-2.5 rounded-2xl">
        <div className="flex gap-2">
          <button
            onClick={() => setSubTab('tutorials')}
            className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-mono font-bold uppercase transition-all ${
              subTab === 'tutorials'
                ? 'bg-lime-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <BookOpen className="w-4 h-4" /> 📖 Обучалки Power Move
          </button>
          
          <button
            onClick={() => setSubTab('videoFeed')}
            className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-mono font-bold uppercase transition-all ${
              subTab === 'videoFeed'
                ? 'bg-lime-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Video className="w-4 h-4" /> 🎥 Видеоотчеты Учеников
          </button>
        </div>

        {subTab === 'videoFeed' && (
          <button
            onClick={() => setShowAddVideo(!showAddVideo)}
            className="flex items-center gap-1 bg-lime-500 hover:bg-lime-600 text-slate-950 px-3 py-1.5 rounded-xl font-bold text-xs font-mono tracking-wide transition-all"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" /> ЗАГРУЗИТЬ ВИДЕО (+100 баллов)
          </button>
        )}
      </div>

      {subTab === 'tutorials' ? (
        /* ================= TAB 1: TUTORIALS HUB ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Tutorial Selector Rail */}
          <div className="lg:col-span-4 space-y-2">
            <span className="text-slate-500 text-xs font-mono uppercase tracking-widest pl-1">Выбери силовой элемент</span>
            <div className="space-y-2">
              {tutorials.map(tut => (
                <button
                  key={tut.id}
                  onClick={() => setActiveTutorial(tut)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center ${
                    activeTutorial.id === tut.id
                      ? 'bg-slate-900 border-lime-500/60 shadow-[0_0_15px_rgba(132,204,22,0.04)] text-white'
                      : 'bg-slate-950 border-slate-900/80 text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-sm tracking-wide font-mono uppercase flex items-center gap-2">
                      {tut.name} 
                      <span className="text-xs font-normal text-slate-500">({tut.russianName})</span>
                    </h4>
                    <span className={`text-[10px] font-mono mt-1 inline-block ${
                      tut.difficulty === 'Easy' ? 'text-green-400' :
                      tut.difficulty === 'Medium' ? 'text-amber-400' :
                      tut.difficulty === 'Hard' ? 'text-rose-400' : 'text-purple-400'
                    }`}>
                      • Сложность: {tut.difficulty}
                    </span>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-slate-600 transition-transform ${activeTutorial.id === tut.id ? 'translate-x-1 text-lime-400' : ''}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Active Tutorial Workspace Details */}
          <div className="lg:col-span-8 bg-slate-950 border border-slate-900 rounded-2xl p-6 space-y-6">
            
            {/* Upper description */}
            <div className="border-b border-slate-900 pb-5">
              <div className="flex justify-between items-baseline flex-wrap gap-2">
                <h3 className="text-2xl font-bold font-sans text-white uppercase tracking-tight flex items-center gap-2">
                  <Award className="w-6 h-6 text-lime-400" />
                  {activeTutorial.name} <span className="text-sm font-normal text-slate-400">({activeTutorial.russianName})</span>
                </h3>
                <span className={`text-xs font-mono font-bold uppercase py-0.5 px-2.5 rounded-full border ${
                  activeTutorial.difficulty === 'Easy' ? 'bg-green-950 text-green-300 border-green-800/40' :
                  activeTutorial.difficulty === 'Medium' ? 'bg-amber-950 text-amber-300 border-amber-800/40' :
                  activeTutorial.difficulty === 'Hard' ? 'bg-rose-950 text-rose-300 border-rose-800/40' :
                  'bg-purple-950 text-purple-300 border-purple-800/40'
                }`}>
                  Сложность: {activeTutorial.difficulty}
                </span>
              </div>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                {activeTutorial.description}
              </p>
            </div>

            {/* Prerequisites to satisfy */}
            <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/50 space-y-2">
              <span className="text-xs font-mono font-bold tracking-wider text-lime-400 uppercase flex items-center gap-1.5">
                🔒 ТРЕБОВАНИЯ ДЛЯ СТАРТА (PREREQUISITES)
              </span>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs font-mono text-slate-300 pl-1">
                {activeTutorial.preRequisites.map((pre, i) => (
                  <li key={i} className="flex items-center gap-2 bg-slate-950/60 p-2 rounded-lg border border-slate-900">
                    <span className="text-lime-400">✔</span> {pre}
                  </li>
                ))}
              </ul>
            </div>

            {/* Step Progression List */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-wider text-amber-500 uppercase block pl-1">🪜 ПОШАГОВАЯ ТЕХНИКА ВЫПОЛНЕНИЯ</span>
              <div className="space-y-2.5">
                {activeTutorial.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-4 p-3 bg-slate-900/50 rounded-xl border border-slate-800/40">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-slate-800 flex items-center justify-center text-xs font-mono font-bold text-lime-400 border border-slate-700">
                      0{idx + 1}
                    </span>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed self-center">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety instructions */}
            <div className="bg-rose-950/20 p-4 rounded-xl border border-rose-900/20 space-y-2">
              <span className="text-xs font-mono font-bold tracking-wider text-rose-400 uppercase flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" /> ТЕХНИКА БЕЗОПАСНОСТИ & ТРАВМООПАСНОСТЬ
              </span>
              <ul className="text-xs text-rose-200 pl-4 list-disc space-y-1">
                {activeTutorial.safetyTips.map((tip, i) => (
                  <li key={i} className="leading-relaxed">{tip}</li>
                ))}
              </ul>
            </div>

            {/* Coach Speed hack tip */}
            <div className="bg-slate-900/80 p-4 rounded-xl border-l-4 border-lime-500 space-y-1">
              <span className="text-xs font-mono font-bold text-lime-400">🔥 ЛАЙФХАК ОТ ТРЕНЕРА ДЛЯ СКОРОСТИ ИНЕРЦИИ:</span>
              <p className="text-slate-300 text-xs font-mono leading-relaxed italic">{activeTutorial.tipsForSpeed}</p>
            </div>

          </div>

        </div>
      ) : (
        /* ================= TAB 2: STUDENT VIDEO FEED ================= */
        <div className="space-y-6">
          
          {/* Add video upload modal overlay */}
          {showAddVideo && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 animate-fadeIn">
              <div className="flex justify-between items-center text-sm font-bold font-mono text-lime-400">
                <span className="flex items-center gap-1"><Sparkles className="w-4 h-4" /> Добавление видеоотчета</span>
                <button onClick={() => setShowAddVideo(false)} className="text-slate-400 hover:text-white font-sans text-xs">× Поближе к кругу</button>
              </div>
              <form onSubmit={handleAddVideo} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                  <label className="text-slate-400 text-xs font-mono block mb-1">Название ролика</label>
                  <input
                    type="text"
                    placeholder="Напр. Мой регресс на гелике"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-sm p-2 rounded-lg text-white font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-mono block mb-1">Элемент</label>
                  <select
                    value={newMove}
                    onChange={(e) => setNewMove(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-sm p-2 rounded-lg text-white font-mono"
                  >
                    <option value="Windmill">Гелик (Windmill)</option>
                    <option value="Flare">Флай (Flare)</option>
                    <option value="Headspin">Хедспин (Headspin)</option>
                    <option value="Swipe">Свайп (Swipe)</option>
                    <option value="Airflare">Эйр Флай (Airflare)</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-mono block mb-1">Локальная ссылка (Опция)</label>
                  <input
                    type="text"
                    placeholder="Вставь URL или оставь пустым"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-sm p-2 rounded-lg text-white font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold p-2.5 rounded-lg text-xs font-mono uppercase transition-all"
                >
                  Опубликовать отчет (+100 баллов)
                </button>
              </form>
            </div>
          )}

          {/* Video Grid Feed */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map(vid => (
              <div
                key={vid.id}
                className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden group hover:border-slate-800 transition-all flex flex-col justify-between"
              >
                
                {/* Simulated video poster player */}
                <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
                  <img
                    src={vid.videoUrl}
                    referrerPolicy="no-referrer"
                    alt={vid.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Neon overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-80" />

                  <button className="relative w-12 h-12 rounded-full bg-lime-500 text-slate-950 flex items-center justify-center shadow-lg transition-transform transform group-hover:scale-110">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </button>

                  <span className="absolute bottom-2 left-2 bg-slate-950/80 border border-slate-800 py-0.5 px-2.5 rounded-full text-[10px] font-mono font-bold text-lime-400">
                    🏷️ {vid.moveName}
                  </span>
                </div>

                {/* Content info description */}
                <div className="p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                      👤 {vid.studentNickname}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{vid.dateAdded}</span>
                  </div>

                  <h5 className="text-white font-sans font-bold text-sm leading-snug group-hover:text-lime-400 transition-colors line-clamp-2">
                    {vid.title}
                  </h5>

                  {/* Verification status by trainer FastWave */}
                  <div className="flex items-center gap-1.5 py-1 text-[10px] font-mono justify-between">
                    <div className="flex items-center gap-1 text-slate-500">
                      {vid.isApprovedByTrainer ? (
                        <span className="bg-lime-950 text-lime-400 border border-lime-500/20 py-0.5 px-2 rounded-md font-bold uppercase">
                          ✔ Оценено тренером
                        </span>
                      ) : (
                        <span className="bg-amber-950 text-amber-300 border border-amber-500/20 py-0.5 px-2 rounded-md font-bold uppercase flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> Ожидает ревью
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Comment and likes counters */}
                  <div className="flex gap-4 pt-2 border-t border-slate-900 text-xs font-mono text-slate-400">
                    <button
                      onClick={() => handleLikeVideo(vid.id)}
                      className="flex items-center gap-1.5 hover:text-rose-400 transition-colors"
                    >
                      <Heart className="w-4 h-4 text-rose-500 fill-current" /> {vid.likes}
                    </button>
                    <span className="flex items-center gap-1.5 cursor-default">
                      <MessageSquare className="w-4 h-4 text-blue-400" /> {vid.commentsCount} коммент.
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>
          
        </div>
      )}

    </div>
  );
}
