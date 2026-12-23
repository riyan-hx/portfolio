import { rounds } from '@/content/game'

export type Phase = 'start' | 'look' | 'ask' | 'result' | 'end'
export type Game = { phase: Phase; round: number; score: number; picked: number | null }
export type Action = { type: 'begin' } | { type: 'timeUp' } | { type: 'answer'; pick: number } | { type: 'next' } | { type: 'again' }

export const start: Game = { phase: 'start', round: 0, score: 0, picked: null }

export function game(s: Game, a: Action): Game {
  switch (a.type) {
    case 'begin':
      return s.phase === 'start' ? { ...start, phase: 'look' } : s
    case 'timeUp':
      return s.phase === 'look' ? { ...s, phase: 'ask' } : s
    case 'answer':
      if (s.phase !== 'ask') return s
      return { ...s, phase: 'result', picked: a.pick, score: s.score + (a.pick === rounds[s.round].right ? 1 : 0) }
    case 'next':
      if (s.phase !== 'result') return s
      return s.round === rounds.length - 1
        ? { ...s, phase: 'end' }
        : { ...s, phase: 'look', round: s.round + 1, picked: null }
    case 'again':
      return s.phase === 'end' ? start : s
  }
}
