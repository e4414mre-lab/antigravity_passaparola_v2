import { GameState, GameSettings, Letter, QuestionStatus } from './types';
import { questionsData, lettersList } from '../data/questions';
import { isCorrectAnswer } from './answerNormalizer';

export function createInitialState(settings: GameSettings): GameState {
  const initialStatuses: Record<Letter, QuestionStatus> = {} as Record<Letter, QuestionStatus>;
  const initialAnswers: Record<Letter, string> = {} as Record<Letter, string>;
  
  lettersList.forEach((l) => {
    initialStatuses[l as Letter] = 'pending';
    initialAnswers[l as Letter] = '';
  });

  const firstRoundQueue = [...lettersList] as Letter[];

  return {
    settings,
    questions: questionsData as Record<Letter, typeof questionsData[keyof typeof questionsData]>,
    statuses: initialStatuses,
    firstRoundQueue,
    secondRoundQueue: [],
    currentLetter: null,
    isSecondRound: false,
    timeLeft: settings.timeLimit,
    score: 0,
    teamScores: { teamA: 0, teamB: 0 },
    activeTeam: 'teamA',
    gameStatus: 'setup',
    answers: initialAnswers,
  };
}

export function startGame(state: GameState): GameState {
  if (state.gameStatus !== 'setup') return state;

  const firstLetter = state.firstRoundQueue[0];
  const updatedStatuses = { ...state.statuses };
  updatedStatuses[firstLetter] = 'active';

  return {
    ...state,
    gameStatus: 'playing',
    currentLetter: firstLetter,
    statuses: updatedStatuses,
    timeLeft: state.settings.timeLimit,
  };
}

export function finishGame(state: GameState): GameState {
  const updatedStatuses = { ...state.statuses };
  // Convert any remaining active/pending/pass to pass (which represents empty/unanswered at the end of the game)
  Object.keys(updatedStatuses).forEach((key) => {
    const l = key as Letter;
    if (updatedStatuses[l] === 'pending' || updatedStatuses[l] === 'active') {
      updatedStatuses[l] = 'pass';
    }
  });

  return {
    ...state,
    gameStatus: 'finished',
    currentLetter: null,
    statuses: updatedStatuses,
  };
}

export function advance(state: GameState): GameState {
  if (state.gameStatus !== 'playing' || !state.currentLetter) return state;

  const { isSecondRound, firstRoundQueue, secondRoundQueue } = state;
  const currentQueue = isSecondRound ? secondRoundQueue : firstRoundQueue;
  const currentIndex = currentQueue.indexOf(state.currentLetter);

  const updatedStatuses = { ...state.statuses };

  // If the current letter status is still active (not marked correct/wrong/pass yet), make it pass/wrong?
  // Usually, it should be marked before advancing, but just in case:
  if (updatedStatuses[state.currentLetter] === 'active') {
    updatedStatuses[state.currentLetter] = 'pass';
  }

  // Find the next letter in the queue
  const nextIndex = currentIndex + 1;

  if (nextIndex < currentQueue.length) {
    const nextLetter = currentQueue[nextIndex];
    updatedStatuses[nextLetter] = 'active';
    
    // Switch team if in team mode
    const nextTeam = state.settings.mode === 'team' 
      ? (state.activeTeam === 'teamA' ? 'teamB' : 'teamA') 
      : state.activeTeam;

    return {
      ...state,
      statuses: updatedStatuses,
      currentLetter: nextLetter,
      activeTeam: nextTeam,
    };
  }

  // End of current queue
  if (!isSecondRound) {
    // Collect all letters marked as 'pass'
    const passes = firstRoundQueue.filter((l) => updatedStatuses[l] === 'pass');

    if (passes.length > 0) {
      // Transition to second round
      const firstPassLetter = passes[0];
      // Reset statuses of all passes to active/pending for the second round visual feedback
      // Actually, we keep them as pass but the active one becomes active
      updatedStatuses[firstPassLetter] = 'active';

      return {
        ...state,
        statuses: updatedStatuses,
        isSecondRound: true,
        secondRoundQueue: passes,
        currentLetter: firstPassLetter,
        activeTeam: state.settings.mode === 'team' 
          ? (state.activeTeam === 'teamA' ? 'teamB' : 'teamA') 
          : state.activeTeam,
      };
    }
  }

  // No more letters to ask, game is finished
  return finishGame(state);
}

export function markCorrect(state: GameState): GameState {
  if (state.gameStatus !== 'playing' || !state.currentLetter) return state;

  const letter = state.currentLetter;
  const updatedStatuses = { ...state.statuses };
  updatedStatuses[letter] = 'correct';

  const isTeam = state.settings.mode === 'team';
  const updatedTeamScores = { ...state.teamScores };
  if (isTeam) {
    updatedTeamScores[state.activeTeam] += 10;
  }

  return advance({
    ...state,
    statuses: updatedStatuses,
    score: state.score + 10,
    teamScores: updatedTeamScores,
  });
}

export function markWrong(state: GameState): GameState {
  if (state.gameStatus !== 'playing' || !state.currentLetter) return state;

  const letter = state.currentLetter;
  const updatedStatuses = { ...state.statuses };
  updatedStatuses[letter] = 'wrong';

  return advance({
    ...state,
    statuses: updatedStatuses,
  });
}

export function passQuestion(state: GameState): GameState {
  if (state.gameStatus !== 'playing' || !state.currentLetter) return state;

  const letter = state.currentLetter;
  const updatedStatuses = { ...state.statuses };

  if (state.isSecondRound) {
    // "Aynı harf ikinci turda tekrar pas geçilirse wrong değil unanswered/boş olarak sonuçlandırılmalıdır."
    // We can leave it as 'pass' which represents unanswered.
    updatedStatuses[letter] = 'pass';
  } else {
    updatedStatuses[letter] = 'pass';
  }

  return advance({
    ...state,
    statuses: updatedStatuses,
  });
}

export function submitAnswer(state: GameState, answerText: string): GameState {
  if (state.gameStatus !== 'playing' || !state.currentLetter) return state;

  const letter = state.currentLetter;
  const question = state.questions[letter];
  const isCorrect = isCorrectAnswer(answerText, question.acceptedAnswers);

  const updatedAnswers = { ...state.answers };
  updatedAnswers[letter] = answerText;

  const nextState = {
    ...state,
    answers: updatedAnswers,
  };

  if (isCorrect) {
    return markCorrect(nextState);
  } else {
    return markWrong(nextState);
  }
}
