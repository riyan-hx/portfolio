export const rounds = [
  { img: 'site-drone-services-full', answers: ['A camera shop', 'A drone company', 'A construction firm'], right: 1, why: 'The photo and the headline say it before you read the rest.' },
  { img: 'site-educkshetra-full', answers: ['An IT training institute', 'A travel agency', 'A job portal'], right: 0, why: 'The headline tells you what you can learn there.' },
  { img: 'game-site-3-adventure-park', answers: ['A hotel', 'A tree nursery', 'An adventure park'], right: 2, why: 'A ferris wheel and water slides. You don’t need the text.' },
]

export const whenWrong = (right: string) =>
  `It’s ${right[0].toLowerCase()}${right.slice(1)}. If you missed it, a customer could too. That’s on the design.`

export const LOOK_MS = 5000
