import { describe, it, expect } from 'vitest';
import { lettersList, questionsData } from '../data/questions';
import { normalizeAnswer, isCorrectAnswer } from '../domain/answerNormalizer';
import { createInitialState, startGame, passQuestion, markCorrect, finishGame } from '../domain/gameEngine';
import { GameSettings } from '../domain/types';

describe('Passaparola Game Engine & Verification Tests', () => {

  // Test 1: 29 harfin sırası ve benzersizliği.
  it('should have 29 unique Turkish letters in the correct order', () => {
    const expectedLetters = [
      'A', 'B', 'C', 'Ç', 'D', 'E', 'F', 'G', 'Ğ', 'H',
      'I', 'İ', 'J', 'K', 'L', 'M', 'N', 'O', 'Ö', 'P',
      'R', 'S', 'Ş', 'T', 'U', 'Ü', 'V', 'Y', 'Z'
    ];
    expect(lettersList).toHaveLength(29);
    expect(lettersList).toEqual(expectedLetters);
    const unique = new Set(lettersList);
    expect(unique.size).toBe(29);
  });

  // Test 2: Her sorunun harfi, modu ve kabul edilen en az bir yanıtı olması.
  it('should verify that all questions have valid letters, clue modes, and at least one accepted answer', () => {
    lettersList.forEach((letter) => {
      const q = questionsData[letter];
      expect(q).toBeDefined();
      expect(q.letter).toBe(letter);
      expect(q.clueMode).toMatch(/startsWith|contains/);
      expect(q.acceptedAnswers.length).toBeGreaterThanOrEqual(1);
    });
  });

  // Test 3: startsWith kaydında ana cevabın ilgili harfle başlaması.
  it('should verify startsWith clue mode answers start with the correct letter', () => {
    lettersList.forEach((letter) => {
      const q = questionsData[letter];
      if (q.clueMode === 'startsWith') {
        const lowerAnswer = q.answer.toLocaleLowerCase('tr-TR');
        const lowerLetter = letter.toLocaleLowerCase('tr-TR');
        expect(lowerAnswer.startsWith(lowerLetter)).toBe(true);
      }
    });
  });

  // Test 4: contains kaydında ana cevabın harfi içermesi.
  it('should verify contains clue mode answers contain the correct letter', () => {
    lettersList.forEach((letter) => {
      const q = questionsData[letter];
      if (q.clueMode === 'contains') {
        const lowerAnswer = q.answer.toLocaleLowerCase('tr-TR');
        const lowerLetter = letter.toLocaleLowerCase('tr-TR');
        expect(lowerAnswer.includes(lowerLetter)).toBe(true);
      }
    });
  });

  // Test 5: Türkçe normalizasyon örnekleri.
  it('should correctly normalize Turkish input variations', () => {
    // Check normalizeAnswer directly
    expect(normalizeAnswer('İTİLAF')).toBe('itilaf');
    expect(normalizeAnswer(' itilaf devletleri ')).toBe('itilaf devletleri');
    expect(normalizeAnswer('Sarıkamış Harekâtı')).toBe('sarıkamış harekatı');
    
    // Check match combinations
    expect(isCorrectAnswer('İTİLAF DEVLETLERİ', ['İtilaf Devletleri'])).toBe(true);
    expect(isCorrectAnswer('sarıkamış harekâtı', ['Sarıkamış Harekâtı'])).toBe(true);
    expect(isCorrectAnswer('sarıkamış harekatı', ['Sarıkamış Harekâtı'])).toBe(true);
  });

  // Test 6: İlk turdan pas kuyruğuna geçiş.
  it('should correctly queue passed questions for the second round', () => {
    const settings: GameSettings = {
      timeLimit: 120,
      mode: 'single',
      teamAName: 'Takım A',
      teamBName: 'Takım B',
      shuffleQuestions: false,
    };
    let state = createInitialState(settings);
    state = startGame(state);

    // Pass first letter (A)
    state = passQuestion(state);
    expect(state.statuses['A']).toBe('pass');
    expect(state.currentLetter).toBe('B');

    // Mark B correct
    state = markCorrect(state);
    expect(state.statuses['B']).toBe('correct');
    
    // Cheat: set queue to end
    state.currentLetter = 'Z';
    state = passQuestion(state); // pass Z, should trigger transition to 2nd round for A and Z
    expect(state.isSecondRound).toBe(true);
    expect(state.secondRoundQueue).toEqual(['A', 'Z']);
    expect(state.currentLetter).toBe('A');
  });

  // Test 7: İkinci tur bitişi.
  it('should finish the game after second round queue is empty', () => {
    const settings: GameSettings = {
      timeLimit: 120,
      mode: 'single',
      teamAName: 'Takım A',
      teamBName: 'Takım B',
      shuffleQuestions: false,
    };
    let state = createInitialState(settings);
    state = startGame(state);
    
    // Simulate being in the second round with only 'A'
    state.isSecondRound = true;
    state.secondRoundQueue = ['A'];
    state.currentLetter = 'A';
    state.statuses['A'] = 'active';

    // Answer 'A' correct
    state = markCorrect(state);
    
    expect(state.gameStatus).toBe('finished');
    expect(state.currentLetter).toBeNull();
  });

  // Test 8: Zaman aşımı.
  it('should transition game state to finished on timeout', () => {
    const settings: GameSettings = {
      timeLimit: 120,
      mode: 'single',
      teamAName: 'Takım A',
      teamBName: 'Takım B',
      shuffleQuestions: false,
    };
    let state = createInitialState(settings);
    state = startGame(state);
    state.timeLeft = 0;
    
    state = finishGame(state);
    expect(state.gameStatus).toBe('finished');
  });
});
