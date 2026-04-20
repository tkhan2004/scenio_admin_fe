// ═══════════════════════════════════════════════════════════
//  Mock Data — Raw objects ONLY.
//  Do NOT export Promise wrappers here.
//  Services import these and wrap them in Promise.resolve().
//  Shape must mirror the real backend response envelope.
// ═══════════════════════════════════════════════════════════

// ── Dashboard Overview ─────────────────────────────────────
export const MOCK_OVERVIEW = {
  summary: {
    totalLearners: 128,
    activeToday: 34,
    totalScenes: 18,
    totalCustomPracticeSessions: 42,
    totalVocabularySaved: 964,
  },
  levelDistribution: [
    { level: 'A1', count: 18 },
    { level: 'A2', count: 57 },
    { level: 'B1', count: 39 },
    { level: 'B2', count: 14 },
  ],
  recentLearners: [
    { id: 'u_01', displayName: 'Nguyen Khang', email: 'khang@example.com', level: 'A2', createdAt: '2026-04-20T08:00:00.000Z' },
    { id: 'u_02', displayName: 'Linh Tran',    email: 'linh@example.com',  level: 'B1', createdAt: '2026-04-20T09:00:00.000Z' },
  ],
  sessionsByDay: [
    { date: '2026-04-14', count: 12 },
    { date: '2026-04-15', count: 17 },
    { date: '2026-04-16', count: 20 },
    { date: '2026-04-17', count: 15 },
    { date: '2026-04-18', count: 23 },
    { date: '2026-04-19', count: 19 },
    { date: '2026-04-20', count: 11 },
  ],
};

// ── Scene List ─────────────────────────────────────────────
export const MOCK_SCENES = {
  summary: { totalScenes: 18, activeScenes: 16 },
  scenes: [
    { id: 'scene_001', title: 'Airport Check-in',    category: 'TRAVEL', difficulty: 'A2', estimatedMinutes: 7,  characterName: 'David', characterRole: 'Check-in Staff',  isActive: true,  sessionsCount: 24 },
    { id: 'scene_002', title: 'Coffee Shop Order',   category: 'DAILY',  difficulty: 'A1', estimatedMinutes: 5,  characterName: 'Mia',   characterRole: 'Barista',         isActive: true,  sessionsCount: 31 },
    { id: 'scene_003', title: 'Job Interview',       category: 'WORK',   difficulty: 'B1', estimatedMinutes: 10, characterName: 'Alex',  characterRole: 'Hiring Manager',  isActive: true,  sessionsCount: 18 },
    { id: 'scene_004', title: 'Doctor Appointment',  category: 'HEALTH', difficulty: 'A2', estimatedMinutes: 8,  characterName: 'Dr. Kim', characterRole: 'General Practitioner', isActive: false, sessionsCount: 7 },
    { id: 'scene_005', title: 'Hotel Check-in',      category: 'TRAVEL', difficulty: 'A1', estimatedMinutes: 6,  characterName: 'Sophie', characterRole: 'Front Desk',     isActive: true,  sessionsCount: 15 },
  ],
};

// ── Scene Detail ───────────────────────────────────────────
export const MOCK_SCENE_DETAIL = {
  scene: {
    id: 'scene_001',
    title: 'Airport Check-in',
    category: 'TRAVEL',
    difficulty: 'A2',
    description: 'Check in luggage and ask about gate, boarding time, and seat.',
    missionText: 'Complete the airport check-in conversation naturally.',
    estimatedMinutes: 7,
    characterName: 'David',
    characterRole: 'Check-in Staff',
    systemPrompt: 'You are a polite airport check-in staff helping a passenger check in their luggage and find their gate.',
    isActive: true,
  },
  vocabulary: [
    { id: 'sv_01', word: 'boarding pass',   definition: 'thẻ lên máy bay',   example: 'Can I see your boarding pass, please?', sortOrder: 1 },
    { id: 'sv_02', word: 'check-in luggage', definition: 'gửi hành lý',       example: 'I need to check in two bags.',          sortOrder: 2 },
    { id: 'sv_03', word: 'departure gate',   definition: 'cổng khởi hành',    example: 'Your departure gate is B12.',           sortOrder: 3 },
  ],
  voicePreset: {
    defaultVoiceId:       'voice_01',
    defaultMaleVoiceId:   'voice_02',
    defaultFemaleVoiceId: 'voice_03',
  },
};

// ── User Detail ────────────────────────────────────────────
export const MOCK_USER_DETAIL = {
  user: {
    id: 'u_01',
    email: 'learner@scenio.dev',
    displayName: 'Scenio Learner',
    avatarUrl: null,
    level: 'A2',
    learningGoal: 'TRAVEL',
    studyFrequency: 'REGULAR',
    selfAssessment: 'GRAMMAR',
    needsLevelTest: false,
    levelTestedAt: '2026-04-02T09:00:00.000Z',
    totalXp: 320,
    streakDays: 7,
    lastActiveDate: '2026-04-19T00:00:00.000Z',
    createdAt: '2026-04-01T08:00:00.000Z',
  },
  summary: {
    completedSessions: 5,
    abandonedSessions: 1,
    customPracticeSessions: 2,
    savedVocabularyCount: 18,
    earnedBadgesCount: 3,
  },
};

// ── User Session History ───────────────────────────────────
export const MOCK_USER_SESSIONS = {
  sessions: [
    { id: 's_001', sourceType: 'CURATED_SCENE',   title: 'Airport Check-in',          status: 'COMPLETED', modality: 'VOICE', grammarScore: 85, vocabularyScore: 78, naturalnessScore: 82, xpEarned: 60, hintCount: 1, startedAt: '2026-04-18T08:00:00.000Z', endedAt: '2026-04-18T08:12:00.000Z' },
    { id: 's_002', sourceType: 'CUSTOM_PRACTICE',  title: 'Frontend Interview Practice', status: 'COMPLETED', modality: 'TEXT', grammarScore: 80, vocabularyScore: 75, naturalnessScore: 79, xpEarned: 55, hintCount: 0, startedAt: '2026-04-19T10:00:00.000Z', endedAt: '2026-04-19T10:14:00.000Z' },
    { id: 's_003', sourceType: 'CURATED_SCENE',   title: 'Coffee Shop Order',           status: 'COMPLETED', modality: 'VOICE', grammarScore: 90, vocabularyScore: 88, naturalnessScore: 91, xpEarned: 70, hintCount: 0, startedAt: '2026-04-17T14:00:00.000Z', endedAt: '2026-04-17T14:09:00.000Z' },
  ],
  total: 3,
};

// ── Mission List ───────────────────────────────────────────
export const MOCK_MISSIONS = {
  missions: [
    { id: 'm_001', title: 'Complete 1 scene today',   description: 'Finish one practice session.',           missionType: 'COMPLETE_SCENE',   targetValue: 1, xpReward: 50, isActive: true },
    { id: 'm_002', title: 'Save 3 new words',          description: 'Add three vocabulary items to your dictionary.', missionType: 'SAVE_VOCABULARY',  targetValue: 3, xpReward: 40, isActive: true },
    { id: 'm_003', title: 'Practice 2 scenes in a day', description: 'Complete two practice sessions in one day.', missionType: 'COMPLETE_SCENE',  targetValue: 2, xpReward: 80, isActive: false },
  ],
};

// ── Badge List ─────────────────────────────────────────────
export const MOCK_BADGES = {
  badges: [
    { id: 'b_001', title: 'First Session',      description: 'Complete your first practice session.', iconKey: 'first_session', conditionType: 'FIRST_SESSION', conditionValue: 1,  xpReward: 30, isActive: true },
    { id: 'b_002', title: 'Vocabulary Builder', description: 'Save 20 words to your dictionary.',     iconKey: 'vocab_builder', conditionType: 'VOCAB_SAVED',   conditionValue: 20, xpReward: 60, isActive: true },
    { id: 'b_003', title: 'Week Streak',         description: 'Study 7 days in a row.',               iconKey: 'streak_7',      conditionType: 'STREAK_DAYS',   conditionValue: 7,  xpReward: 100, isActive: true },
  ],
};

// ── Voice List ─────────────────────────────────────────────
export const MOCK_VOICES = {
  voices: [
    { id: 'voice_01', displayName: 'Emma HR Warm',      description: 'Professional, warm, confident',  gender: 'FEMALE', locale: 'en-US', accent: 'American', provider: 'ELEVENLABS', realtimeProvider: 'OPENAI', latencyTier: 'LOW', isActive: true },
    { id: 'voice_02', displayName: 'David Airport Calm', description: 'Calm, helpful, polite',         gender: 'MALE',   locale: 'en-GB', accent: 'British',  provider: 'ELEVENLABS', realtimeProvider: 'OPENAI', latencyTier: 'LOW', isActive: true },
    { id: 'voice_03', displayName: 'Sophie Café Bright', description: 'Friendly, energetic, casual',   gender: 'FEMALE', locale: 'en-AU', accent: 'Australian', provider: 'ELEVENLABS', realtimeProvider: 'OPENAI', latencyTier: 'MED', isActive: false },
  ],
};
