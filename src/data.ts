import { Student, Task, Achievement, PowerMoveTutorial, TrainingSession, Track, VideoClip } from './types';

export const POWER_MOVES_TUTORIALS: PowerMoveTutorial[] = [
  {
    id: 'windmill',
    name: 'Windmill',
    russianName: 'Гелик',
    difficulty: 'Medium',
    description: 'Один из самых узнаваемых и фундаментальных силовых элементов (Power Move) в брейкинге, при котором танцор вращается на полу, перекатываясь с груди на лопатки и спину с широко расставленными ногами.',
    preRequisites: ['Фриз на локте (Elbow Freeze)', 'Стойка на руках (Handstand)', 'Базовый мостик для гибкости'],
    steps: [
      'Старт из стартового положения на полу (беби-фриз на локте) с максимально разведенными прямыми ногами.',
      'Замах маховой ногой по широкому кругу parallel к полу, создавая угловой момент вращения.',
      'Толчок опорной рукой, опускание тела на плечо и лопатки без касания бедрами пола.',
      'Перекат через плечи с сохранением согнутой спины и широко раскинутых натянутых ног.',
      'Выход обратно на опорную руку в положение фриза для захода на следующий круг.'
    ],
    safetyTips: [
      'Всегда держите ноги сжатыми и натянутыми в коленях — согнутые ноги гасят инерцию и могут травмировать суставы.',
      'Не прыгайте на пол голой спиной! Перекат должен быть мягким, с шеи и лопаток.',
      'Используйте кофту или специальную футболку, закрывающую плечи для уменьшения скольжения и трения.'
    ],
    tipsForSpeed: 'Для ускорения гелика прижимайте голову плотнее к полу во время переката и сильнее складывайтесь в складке.'
  },
  {
    id: 'flare',
    name: 'Flare',
    russianName: 'Флай',
    difficulty: 'Hard',
    description: 'Элемент, заимствованный из спортивной гимнастики. Танцор вращает широко разведенные ноги вокруг своего тела, удерживая вес только на руках попеременно.',
    preRequisites: ['Стойка на руках у стены 1 мин', 'Хороший поперечный шпагат', 'Отжимания в упоре лежа не менее 40 раз'],
    steps: [
      'Встаньте в упор на полу, правая нога впереди, левая отведена назад.',
      'С сильным замахом левой ноги вперед и вверх выталкивайте таз вверх, перенося вес на левую руку.',
      'Пронесите правую ногу под собой, отрывая правую руку, делая перемах ноги вперед.',
      'Быстро перенесите вес на правую руку, прокидывая ноги назад с максимальным раскрытием таза.',
      'Выталкивайте спину вверх грудью, возвращаясь в исходное положение спереди.'
    ],
    safetyTips: [
      'Держите таз максимально высоко, если таз падает — ноги зацепят пол.',
      'Разминайте запястья тщательно перед тренировкой. Нагрузка на кистевые суставы колоссальна.',
      'Тренируйте как передний флай, так и удержание планки на руках.'
    ],
    tipsForSpeed: 'Скорость флая зависит от резкости маха первой ногой и мгновенной смены опорной руки.'
  },
  {
    id: 'headspin',
    name: 'Headspin',
    russianName: 'Хедспин (Вращение на голове)',
    difficulty: 'Hard',
    description: 'Вращение на голове в вертикальной оси. Может совершаться как с помощью рук для толчка, так и без рук (без рук — высший пилотаж!).',
    preRequisites: ['Уверенная стойка на голове (Headstand) без опоры стеной', 'Сильная шея', 'Хороший баланс'],
    steps: [
      'Опуститься на голову, образуя треугольник опоры: голова и две руки.',
      'Развести ноги в стороны для лучшего баланса и начать медленное подкручивание руками.',
      'Использовать ноги как балансир: сведение ног ускоряет кручение, разведение — замедляет.',
      'Постепенно отрывать ладони от пола, ловя точку центра тяжести на макушке головы.',
      'Контролировать обороты за счет раскрытия и закрытия шпагата.'
    ],
    safetyTips: [
      'Используйте специальную шапку со скользким покрытием и мягкой подкладкой (Spin-cap) для защиты кожи головы и шеи.',
      'Никогда не крутитесь на шее! Сила вращения должна идти через макушку строго перпендикулярно.',
      'При появлении малейшей боли в шее прекратите тренировку элемента.'
    ],
    tipsForSpeed: 'Сведите ноги вместе и вытяните их струной вверх, чтобы резко увеличить угловую скорость.'
  },
  {
    id: 'swipe',
    name: 'Swipe',
    russianName: 'Свайп',
    difficulty: 'Easy',
    description: 'Динамичный силовой элемент, при котором танцор делает полный поворот тела на 360 градусов, прыгая с рук на ноги и отталкиваясь от пола скручиванием таза.',
    preRequisites: ['Мостик из положения стоя', 'Упор на руках сзади (крабик)', 'Базовые прыжки на руках'],
    steps: [
      'Начало из упора сзади с согнутыми коленями (положение краба).',
      'Забросьте правую руку по кругу назад, одновременно отталкиваясь ногами и выкручивая бедра вверх.',
      'Оттолкнитесь левой рукой, переходя в фазу полета, переворачиваясь спиной к потолку.',
      'В воздухе скрутите бедра, чтобы приземлиться сначала на одну, а потом на другую ногу.',
      'Верните руку на пол для продолжения непрерывных свайпов.'
    ],
    safetyTips: [
      'Приземляйтесь мягко на носки, а не на пятки, чтобы избежать сотрясения суставов.',
      'Не прогибайте поясницу слишком сильно без жесткого кора — держите пресс напряженным.',
      'Контролируйте плечевой пояс.'
    ],
    tipsForSpeed: 'Резкий рывок бедер и вытягивание свободной руки дадут взрывную скорость прыжка.'
  },
  {
    id: 'airflare',
    name: 'Air Flare',
    russianName: 'Эйр Флай (Бочка)',
    difficulty: 'Extreme',
    description: 'Один из самых сложных и зрелищных элементов в мире брейк-данса. Танцор вращается на 360 градусов в воздухе по кругу, перепрыгивая с одной руки на другую в наклонном положении тела.',
    preRequisites: ['Минимум 15 чистых Флаев (Flare) подряд', 'Стойка на руках с прыжками на одной руке', 'Идеальный мах ногами'],
    steps: [
      'Заход может выполняться с флая, гелика или со стойки на руках.',
      'Сильный мах ногами по диагонали вверх с одновременным толчком ведущей руки.',
      'Корпус под углом 45 градусов к полу совершает оборот в воздухе.',
      'Ловление пола второй рукой в фазе полета, амортизируя плечевым суставом.',
      'Перенос веса, толчок и переход на исходную руку.'
    ],
    safetyTips: [
      'Крайне травмоопасный элемент! Обязательно используйте налокотники и кистевые суппорты.',
      'Учите элемент на мягких матах или специальном упругом покрытии.',
      'Категорически запрещено пробовать без подготовленного тренера рядом.'
    ],
    tipsForSpeed: 'Чем ближе к вертикали тело и чем шире размах ног, тем быстрее и стабильнее летит Air Flare.'
  }
];

export const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Отработка захода на Гелик', description: 'Сделать 30 чистых попыток захода из беби-фриза с акцентом на широкий мах ногой.', completed: false, points: 50, category: 'Windmill', difficulty: 'Beginner' },
  { id: 't2', title: '5 Флаев в связку', description: 'Выполнить подряд 5 кругов силового флая без зацепа пола ногами.', completed: false, points: 150, category: 'Flare', difficulty: 'Intermediate' },
  { id: 't3', title: 'Удержание стойки на голове', description: 'Простоять на голове без помощи рук и стены в свободном балансе в течение 30 секунд.', completed: false, points: 80, category: 'Headspin', difficulty: 'Beginner' },
  { id: 't4', title: 'Свайп с одной руки', description: 'Сделать связку из 10 свайпов, отталкиваясь и приземляясь полностью с ровной траекторией.', completed: false, points: 100, category: 'Swipe', difficulty: 'Intermediate' },
  { id: 't5', title: 'Заход на Эйр Флай', description: 'Выполнить безопасный сброс с флая на стойку и первый прыжок-перекрут на маты.', completed: false, points: 200, category: 'Airflare', difficulty: 'Advanced' },
  { id: 't6', title: 'Физическая подкачка плеч', description: 'Выполнить 3 подхода по 15 отжиманий в стойке на руках у стены.', completed: false, points: 60, category: 'General', difficulty: 'Beginner' },
  { id: 't7', title: 'Растяжка в шпагат', description: '30 минут глубокой растяжки на продольный и поперечный шпагат для облегчения махов ног.', completed: false, points: 40, category: 'General', difficulty: 'Beginner' }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'a1', title: 'Вращение запущено!', description: 'Сделать свой первый чистый круг гелика.', iconName: 'RotateCw', unlocked: false, pointsValue: 100, progress: 0, targetType: 'windmill_one' },
  { id: 'a2', title: 'Летящий Флай', description: 'Выполнить 10 кругов флая за одну тренировку.', iconName: 'Wind', unlocked: false, pointsValue: 150, progress: 0, targetType: 'flare_10' },
  { id: 'a3', title: 'Винтовой Штурм', description: 'Продержаться в хедспине 10 полных оборотов.', iconName: 'Compass', unlocked: false, pointsValue: 200, progress: 0, targetType: 'headspin_10' },
  { id: 'a4', title: 'Властелин Гравитации', description: 'Успешно сделать первый полный переход в Air Flare.', iconName: 'Zap', unlocked: false, pointsValue: 300, progress: 0, targetType: 'airflare_one' },
  { id: 'a5', title: 'Железная Шея', description: 'Простоять на голове суммарно 15 минут за неделю.', iconName: 'Shield', unlocked: false, pointsValue: 120, progress: 0, targetType: 'headstand_time' },
  { id: 'a6', title: 'Бумбокс Чемпион', description: 'Набрать 1000 баллов рейтинга в студии.', iconName: 'Trophy', unlocked: false, pointsValue: 250, progress: 0, targetType: 'score_1000' }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 's1',
    nickname: 'B-Boy Windmill',
    realName: 'Илья Никитин',
    level: 'Intermediate',
    points: 780,
    completedTasksCount: 8,
    avatarSeed: 'char1',
    focusElement: 'Windmill (Гелик)',
    joinDate: '15 Сентября 2025',
    tasks: [
      { id: 'sw1', title: 'Гелик через плечо', description: 'Сгладить фазу перехода на правое лопаточное сочленение без прыжков.', completed: true, points: 50, category: 'Windmill', difficulty: 'Beginner' },
      { id: 'sw2', title: 'Связка Гелик -> Фриз на голове', description: 'Выполнить 3 круга гелика и мягко выйти в стойку на голове.', completed: false, points: 120, category: 'Windmill', difficulty: 'Intermediate' },
      ...INITIAL_TASKS.map(t => ({ ...t, id: `${t.id}_s1` }))
    ],
    achievements: [
      { ...INITIAL_ACHIEVEMENTS[0], unlocked: true, unlockedAt: '2026-04-12', progress: 100 },
      { ...INITIAL_ACHIEVEMENTS[4], unlocked: true, unlockedAt: '2026-05-18', progress: 100 },
      ...INITIAL_ACHIEVEMENTS.slice(1, 4).map(a => ({ ...a, id: `${a.id}_s1` })),
      { ...INITIAL_ACHIEVEMENTS[5], id: 'a6_s1', progress: 78 }
    ]
  },
  {
    id: 's2',
    nickname: 'B-Girl Flare',
    realName: 'Алёна Смирнова',
    level: 'Advanced',
    points: 1350,
    completedTasksCount: 14,
    avatarSeed: 'char2',
    focusElement: 'Flare (Флай) & Airflare',
    joinDate: '01 Июня 2024',
    tasks: [
      { id: 'sf1', title: 'Флай с отжиманием', description: 'Сделать 3 круга флая с высоким выталкиванием на руках.', completed: true, points: 90, category: 'Flare', difficulty: 'Intermediate' },
      { id: 'sf2', title: 'Связка Флай -> Гелик', description: 'Осуществить красивый переход со флая на спину в гелик без пауз.', completed: true, points: 150, category: 'Flare', difficulty: 'Advanced' },
      ...INITIAL_TASKS.map(t => ({ ...t, id: `${t.id}_s2` }))
    ],
    achievements: [
      { ...INITIAL_ACHIEVEMENTS[0], unlocked: true, unlockedAt: '2025-08-10', progress: 100 },
      { ...INITIAL_ACHIEVEMENTS[1], unlocked: true, unlockedAt: '2026-02-14', progress: 100 },
      { ...INITIAL_ACHIEVEMENTS[4], unlocked: true, unlockedAt: '2025-11-20', progress: 100 },
      { ...INITIAL_ACHIEVEMENTS[5], unlocked: true, unlockedAt: '2026-05-01', progress: 100 },
      ...INITIAL_ACHIEVEMENTS.slice(2, 4).map(a => ({ ...a, id: `${a.id}_s2` }))
    ]
  },
  {
    id: 's3',
    nickname: 'B-Boy Headspin',
    realName: 'Денис Морозов',
    level: 'Pro',
    points: 1820,
    completedTasksCount: 22,
    avatarSeed: 'char3',
    focusElement: 'Headspin (Хедспин) & Airflare',
    joinDate: '10 Марта 2023',
    tasks: [
      { id: 'sh1', title: 'Толчок без рук в Хедспине', description: 'Сделать 5 оборотов хедспина без помощи рук на одной макушке.', completed: true, points: 180, category: 'Headspin', difficulty: 'Master' },
      ...INITIAL_TASKS.map(t => ({ ...t, id: `${t.id}_s3` }))
    ],
    achievements: [
      { ...INITIAL_ACHIEVEMENTS[0], unlocked: true, unlockedAt: '2024-03-24', progress: 100 },
      { ...INITIAL_ACHIEVEMENTS[1], unlocked: true, unlockedAt: '2024-09-12', progress: 100 },
      { ...INITIAL_ACHIEVEMENTS[2], unlocked: true, unlockedAt: '2025-01-15', progress: 100 },
      { ...INITIAL_ACHIEVEMENTS[4], unlocked: true, unlockedAt: '2024-05-02', progress: 100 },
      { ...INITIAL_ACHIEVEMENTS[5], unlocked: true, unlockedAt: '2025-10-30', progress: 100 },
      ...INITIAL_ACHIEVEMENTS.slice(3, 4).map(a => ({ ...a, id: `${a.id}_s3` }))
    ]
  },
  {
    id: 's4',
    nickname: 'B-Boy Swipe',
    realName: 'Артём Карпов',
    level: 'Beginner',
    points: 320,
    completedTasksCount: 2,
    avatarSeed: 'char4',
    focusElement: 'Swipe (Свайп)',
    joinDate: '01 Апреля 2026',
    tasks: INITIAL_TASKS.map(t => ({ ...t, id: `${t.id}_s4` })),
    achievements: INITIAL_ACHIEVEMENTS.map(a => ({ ...a, id: `${a.id}_s4` }))
  }
];

export const BREAKBEAT_TRACKS: Track[] = [
  { id: 'tr1', title: 'Speed Beats Break', bpm: 132, duration: '2:45', category: 'Breakbeat' },
  { id: 'tr2', title: 'B-Boy Street Anthem', bpm: 125, duration: '3:10', category: 'Electro' },
  { id: 'tr3', title: 'Boombox Funk Master', bpm: 114, duration: '3:50', category: 'Funk' },
  { id: 'tr4', title: 'Power Move Inferno', bpm: 138, duration: '2:24', category: 'Breakbeat' },
  { id: 'tr5', title: 'Cyber Break session', bpm: 118, duration: '4:02', category: 'Hip-Hop' }
];

export const INITIAL_VIDEOS: VideoClip[] = [
  {
    id: 'v1',
    title: 'Мой первый чистый Флай во фриз!',
    studentNickname: 'B-Girl Flare',
    moveName: 'Flare',
    videoUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    likes: 24,
    commentsCount: 5,
    dateAdded: '2026-05-25',
    isApprovedByTrainer: true
  },
  {
    id: 'v2',
    title: 'Попытка захода на Airflare на мягких матах',
    studentNickname: 'B-Boy Headspin',
    moveName: 'Airflare',
    videoUrl: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=800&q=80',
    likes: 42,
    commentsCount: 12,
    dateAdded: '2026-05-26',
    isApprovedByTrainer: true
  },
  {
    id: 'v3',
    title: 'Отрабатываю жесткий гелик по совету тренера',
    studentNickname: 'B-Boy Windmill',
    moveName: 'Windmill',
    videoUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    likes: 18,
    commentsCount: 3,
    dateAdded: '2026-05-27',
    isApprovedByTrainer: false
  }
];

/**
 * Dynamic Calendar Session generator focusing relative to the Current Date (May 28th, 2026)
 */
export function generateTrainingSessions(currentDateStr = '2026-05-28'): TrainingSession[] {
  const baseDate = new Date(currentDateStr);
  
  // Helper to add days
  const addDays = (date: Date, days: number): string => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result.toISOString().split('T')[0];
  };

  return [
    {
      id: 'ts1',
      title: 'Power Move Intensive: Махи ног и Флай',
      time: '16:00 - 17:30',
      date: addDays(baseDate, -2), // 26th May
      trainer: 'B-Boy FastWave',
      type: 'Power Move Intensive',
      capacity: 15,
      enrolledStudentsCount: 15,
      isEnrolled: false,
      pointsReward: 40
    },
    {
      id: 'ts2',
      title: 'Power Move Basics: Гелик с нуля',
      time: '18:00 - 19:30',
      date: addDays(baseDate, -1), // 27th May
      trainer: 'B-Boy SpinFast',
      type: 'Power Move Basics',
      capacity: 20,
      enrolledStudentsCount: 12,
      isEnrolled: false,
      pointsReward: 30
    },
    {
      id: 'ts3',
      title: 'Power Move Intensive: Вращения на голове',
      time: '15:30 - 17:00',
      date: addDays(baseDate, 0), // Today (28th May)
      trainer: 'B-Girl Screw',
      type: 'Power Move Intensive',
      capacity: 12,
      enrolledStudentsCount: 8,
      isEnrolled: false,
      pointsReward: 50
    },
    {
      id: 'ts4',
      title: 'Open Jam: Свободные спарринги и отработка',
      time: '18:30 - 21:00',
      date: addDays(baseDate, 0), // Today (28th May)
      trainer: 'B-Boy FastWave',
      type: 'Open Practice',
      capacity: 30,
      enrolledStudentsCount: 22,
      isEnrolled: false,
      pointsReward: 20
    },
    {
      id: 'ts5',
      title: 'Power Move Intensive: Прыжки в Air Flare',
      time: '17:00 - 18:30',
      date: addDays(baseDate, 1), // Tomorrow (29th May)
      trainer: 'B-Boy FastWave',
      type: 'Power Move Intensive',
      capacity: 10,
      enrolledStudentsCount: 6,
      isEnrolled: false,
      pointsReward: 60
    },
    {
      id: 'ts6',
      title: 'Kids Break: Базовый пауэрмув для детей',
      time: '14:00 - 15:15',
      date: addDays(baseDate, 2), // Saturday (30th May)
      trainer: 'B-Girl Screw',
      type: 'Kids Break',
      capacity: 15,
      enrolledStudentsCount: 7,
      isEnrolled: false,
      pointsReward: 30
    },
    {
      id: 'ts7',
      title: 'Power Move Basics: Свайпы и спин-техника',
      time: '16:00 - 17:30',
      date: addDays(baseDate, 2), // Saturday (30th May)
      trainer: 'B-Boy SpinFast',
      type: 'Power Move Basics',
      capacity: 18,
      enrolledStudentsCount: 11,
      isEnrolled: false,
      pointsReward: 30
    },
    {
      id: 'ts8',
      title: 'Воскресный Джем & Баттлы студии Бумбокс',
      time: '15:00 - 19:00',
      date: addDays(baseDate, 3), // Sunday (31st May)
      trainer: 'Все Тренеры',
      type: 'Open Practice',
      capacity: 50,
      enrolledStudentsCount: 38,
      isEnrolled: false,
      pointsReward: 40
    },
    {
      id: 'ts9',
      title: 'Power Move Basics: Круговое выталкивание',
      time: '18:00 - 19:30',
      date: addDays(baseDate, 4), // Monday (1st June)
      trainer: 'B-Boy SpinFast',
      type: 'Power Move Basics',
      capacity: 20,
      enrolledStudentsCount: 4,
      isEnrolled: false,
      pointsReward: 30
    }
  ];
}
