// Every WhatsApp message on the site.
export const messages = {
  hello: 'Hi Riyan, I saw your portfolio.',
  firstScreen: 'Hi Riyan, I want the ₹4,000 first-screen offer. My homepage/app link is: ',
  test: 'Hi Riyan, please test my website.',
  testTyped: (typed: string) => `Hi Riyan, please test my website: ${typed}`,
  branding: 'Hi Riyan, I need branding.',
  brandingTyped: (typed: string) => `Hi Riyan, I need branding. My business name is ${typed}`,
  event: 'Hi Riyan, I have an event coming up and need the designs.',
  need: (item: string) => `Hi Riyan, I need this: ${item}.`,
  design: 'Hi Riyan, I want design only for my website.',
  both: 'Hi Riyan, I want design and build for my website.',
  build: 'Hi Riyan, I want build only for my website.',
  quote: 'Hi Riyan, I picked what I need on your site. Can we talk about the price?',
  // The space at the end lets the visitor finish the sentence.
  project: (name: string) => `Hi Riyan, I saw your ${name} project. I need something like it for `,
  postcard: 'Hi Riyan, got your postcard. My website is ',
}
