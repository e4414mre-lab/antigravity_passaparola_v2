export type Letter =
  | 'A' | 'B' | 'C' | 'Ç' | 'D' | 'E' | 'F' | 'G' | 'Ğ' | 'H'
  | 'I' | 'İ' | 'J' | 'K' | 'L' | 'M' | 'N' | 'O' | 'Ö' | 'P'
  | 'R' | 'S' | 'Ş' | 'T' | 'U' | 'Ü' | 'V' | 'Y' | 'Z';

export type Question = {
  id: string;
  letter: Letter;
  clueMode: 'startsWith' | 'contains';
  prompt: string;
  answer: string;
  acceptedAnswers: string[];
  category: 'nedenler' | 'devletler' | 'cepheler' | 'antlasmalar' | 'sonuclar' | 'kavramlar' | 'kisiler' | 'cografya' | 'savasa-giris';
  explanation?: string;
};

export type QuestionStatus = 'pending' | 'active' | 'correct' | 'wrong' | 'pass';

export type GameMode = 'single' | 'team';

export type GameSettings = {
  timeLimit: number; // in seconds, 0 means unlimited
  mode: GameMode;
  teamAName: string;
  teamBName: string;
  shuffleQuestions: boolean;
};

export type GameState = {
  settings: GameSettings;
  questions: Record<Letter, Question>;
  statuses: Record<Letter, QuestionStatus>;
  firstRoundQueue: Letter[];
  secondRoundQueue: Letter[];
  currentLetter: Letter | null;
  isSecondRound: boolean;
  timeLeft: number;
  score: number;
  teamScores: { teamA: number; teamB: number };
  activeTeam: 'teamA' | 'teamB';
  gameStatus: 'setup' | 'playing' | 'paused' | 'finished';
  answers: Record<Letter, string>; // User's entered text
};
