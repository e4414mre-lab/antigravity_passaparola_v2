import { useState, useEffect, useRef, useCallback } from 'react';
import { GameState, GameSettings } from '../domain/types';
import {
  createInitialState,
  startGame as engineStartGame,
  submitAnswer as engineSubmitAnswer,
  markCorrect as engineMarkCorrect,
  markWrong as engineMarkWrong,
  passQuestion as enginePassQuestion,
  finishGame as engineFinishGame,
} from '../domain/gameEngine';

const STORAGE_KEY = 'inkilap-passaparola:v1';

// Web Audio API Sound Synthesizer for offline compatibility
function playBeep(type: 'correct' | 'wrong' | 'pass') {
  try {
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;
    
    if (type === 'correct') {
      // Nice ascending major chord tone
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'wrong') {
      // Lower warning tone
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'pass') {
      // Quick soft neutral swoosh
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(450, now + 0.15);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch (err) {
    console.warn("Audio context playback blocked or not supported:", err);
  }
}

export function useGame() {
  const [state, setState] = useState<GameState>(() => {
    // Try to load from localStorage
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GameState;
        // Verify schema basic check (e.g. settings exist)
        if (parsed && parsed.settings && parsed.gameStatus) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Failed to load game state from localStorage:", e);
    }
    
    // Default fallback (needs setup first)
    const defaultSettings: GameSettings = {
      timeLimit: 120,
      mode: 'single',
      teamAName: 'Takım A',
      teamBName: 'Takım B',
      shuffleQuestions: false,
    };
    return createInitialState(defaultSettings);
  });

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<any>(null);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    try {
      if (state.gameStatus === 'finished') {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (e) {
      console.warn("Failed to save state to localStorage:", e);
    }
  }, [state]);

  // Handle timer countdown
  useEffect(() => {
    if (state.gameStatus === 'playing' && !isPaused && state.settings.timeLimit > 0) {
      timerRef.current = setInterval(() => {
        setState((prev) => {
          if (prev.timeLeft <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            if (soundEnabled) playBeep('wrong');
            return engineFinishGame(prev);
          }
          return {
            ...prev,
            timeLeft: prev.timeLeft - 1,
          };
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [state.gameStatus, isPaused, state.settings.timeLimit, soundEnabled]);

  const initGame = useCallback((settings: GameSettings) => {
    const freshState = createInitialState(settings);
    setState(freshState);
    setIsPaused(false);
  }, []);

  const startGameAction = useCallback(() => {
    setState((prev) => engineStartGame(prev));
    setIsPaused(false);
  }, []);

  const submitAnswerAction = useCallback((answerText: string) => {
    setState((prev) => {
      const nextState = engineSubmitAnswer(prev, answerText);
      if (soundEnabled && prev.currentLetter) {
        const question = prev.questions[prev.currentLetter];
        const correct = question.acceptedAnswers.some(
          (ans) => ans.trim().toLocaleLowerCase('tr-TR') === answerText.trim().toLocaleLowerCase('tr-TR')
        ); // Simple check for sound triggering
        playBeep(correct ? 'correct' : 'wrong');
      }
      return nextState;
    });
  }, [soundEnabled]);

  const markCorrectAction = useCallback(() => {
    if (soundEnabled) playBeep('correct');
    setState((prev) => engineMarkCorrect(prev));
  }, [soundEnabled]);

  const markWrongAction = useCallback(() => {
    if (soundEnabled) playBeep('wrong');
    setState((prev) => engineMarkWrong(prev));
  }, [soundEnabled]);

  const passQuestionAction = useCallback(() => {
    if (soundEnabled) playBeep('pass');
    setState((prev) => enginePassQuestion(prev));
  }, [soundEnabled]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const restartGame = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState(state.settings));
    setIsPaused(false);
  }, [state.settings]);

  return {
    state,
    isPaused,
    soundEnabled,
    initGame,
    startGame: startGameAction,
    submitAnswer: submitAnswerAction,
    markCorrect: markCorrectAction,
    markWrong: markWrongAction,
    passQuestion: passQuestionAction,
    togglePause,
    toggleSound,
    restartGame,
  };
}
