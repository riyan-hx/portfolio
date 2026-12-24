export const rounds = [
  { img: 'site-drone-services-full', answers: ['A camera shop', 'A drone company', 'A construction firm'], right: 1, why: 'The photo and the headline say it before you read the rest.' },
  { img: 'site-educkshetra-full', answers: ['An IT training institute', 'A travel agency', 'A job portal'], right: 0, why: 'The headline tells you what you can learn there.' },
  { img: 'game-site-3-adventure-park', answers: ['A hotel', 'A tree nursery', 'An adventure park'], right: 2, why: 'A ferris wheel and water slides. You don’t need the text.' },
]

export const whenWrong = (right: string) =>
  `It’s ${right[0].toLowerCase()}${right.slice(1)}. If you missed it, a customer could too. That’s on the design.`

export const LOOK_MS = 5000
/** The website stays this much longer once the timer has gone. */
export const EXTRA_MS = 2000

/** What we say after an answer. `ms` is how long the website had been showing. */
export function reply(round: number, picked: number, ms: number) {
  const { answers, right, why } = rounds[round]
  const name = answers[right]
  if (picked !== right) {
    return {
      title: 'Not this one',
      text: ms < 2000 ? `It’s ${name[0].toLowerCase()}${name.slice(1)}. That was a quick guess, so take another look.` : whenWrong(name),
    }
  }
  if (ms < 1000) return { title: 'Under 1 second!', text: `That’s impressive. ${why}` }
  if (ms < 2000) return { title: 'Under 2 seconds!', text: `That’s impressive. ${why}` }
  if (ms < LOOK_MS) return { title: `Yes, under ${Math.floor(ms / 1000) + 1} seconds`, text: why }
  return { title: 'Yes, you got it', text: why }
}
