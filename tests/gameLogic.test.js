import { describe, it, expect } from 'vitest';
import { createCards, shuffleCards, checkMatch, resetGame, getGameStats } from '../src/utils/gameLogic.js';

describe('Game Logic', () => {
  describe('createCards', () => {
    it('should create 16 cards (8 pairs)', () => {
      const cards = createCards();
      expect(cards).toHaveLength(16);
    });

    it('should create pairs of matching values', () => {
      const cards = createCards();
      const values = cards.map(c => c.value);
      values.forEach(value => {
        const count = values.filter(v => v === value).length;
        expect(count).toBe(2);
      });
    });

    it('should have unique IDs', () => {
      const cards = createCards();
      const ids = cards.map(c => c.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(16);
    });

    it('should initialize cards as not matched and not flipped', () => {
      const cards = createCards();
      cards.forEach(card => {
        expect(card.matched).toBe(false);
        expect(card.flipped).toBe(false);
      });
    });
  });

  describe('shuffleCards', () => {
    it('should return array of same length', () => {
      const cards = createCards();
      const shuffled = shuffleCards(cards);
      expect(shuffled).toHaveLength(cards.length);
    });

    it('should not mutate original array', () => {
      const cards = createCards();
      const original = [...cards];
      shuffleCards(cards);
      expect(cards).toEqual(original);
    });

    it('should contain same cards after shuffle', () => {
      const cards = createCards();
      const shuffled = shuffleCards(cards);
      const originalIds = cards.map(c => c.id).sort();
      const shuffledIds = shuffled.map(c => c.id).sort();
      expect(shuffledIds).toEqual(originalIds);
    });

    it('should randomize card positions', () => {
      const cards = createCards();
      let differentOrder = false;

      for (let i = 0; i < 5; i++) {
        const shuffled = shuffleCards(cards);
        const isIdentical = shuffled.every((card, idx) => card.id === cards[idx].id);
        if (!isIdentical) {
          differentOrder = true;
          break;
        }
      }

      expect(differentOrder).toBe(true);
    });
  });

  describe('checkMatch', () => {
    it('should return true for matching cards', () => {
      const card1 = { id: 0, value: '🌟', matched: false };
      const card2 = { id: 1, value: '🌟', matched: false };
      expect(checkMatch(card1, card2)).toBe(true);
    });

    it('should return false for non-matching cards', () => {
      const card1 = { id: 0, value: '🌟', matched: false };
      const card2 = { id: 2, value: '🎨', matched: false };
      expect(checkMatch(card1, card2)).toBe(false);
    });
  });

  describe('resetGame', () => {
    it('should reset all cards to not matched and not flipped', () => {
      let cards = createCards();
      // Mark some cards as matched and flipped
      cards[0].matched = true;
      cards[1].flipped = true;

      cards = resetGame(cards);

      cards.forEach(card => {
        expect(card.matched).toBe(false);
        expect(card.flipped).toBe(false);
      });
    });

    it('should preserve card IDs and values', () => {
      const original = createCards();
      const reset = resetGame(original);

      reset.forEach((card, idx) => {
        expect(card.id).toBe(original[idx].id);
        expect(card.value).toBe(original[idx].value);
      });
    });
  });

  describe('getGameStats', () => {
    it('should calculate correct game progress', () => {
      let cards = createCards();
      // Mark 2 pairs as matched (4 cards)
      cards[0].matched = true;
      cards[1].matched = true;
      cards[2].matched = true;
      cards[3].matched = true;

      const stats = getGameStats(cards);
      expect(stats.matched).toBe(2);
      expect(stats.totalPairs).toBe(8);
      expect(stats.won).toBe(false);
    });

    it('should detect win condition', () => {
      let cards = createCards();
      // Mark all cards as matched
      cards = cards.map(card => ({ ...card, matched: true }));

      const stats = getGameStats(cards);
      expect(stats.matched).toBe(8);
      expect(stats.won).toBe(true);
    });
  });
});
