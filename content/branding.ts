import { inr, price } from './prices'

export const planexPages = [
  { label: 'Cover', img: 'planex-brochure-mockup', alt: 'PlaneX brochure cover' },
  { label: 'Inside', img: 'planex-page-inside', alt: 'An inside page of the PlaneX brochure' },
  { label: 'Front page', img: 'planex-page-front', alt: 'The front page of the PlaneX brochure', portrait: true },
  { label: 'Services', img: 'planex-page-services', alt: 'The services page of the PlaneX brochure', portrait: true },
  { label: 'Back page', img: 'planex-page-back', alt: 'The back page of the PlaneX brochure', portrait: true },
]

// x, y, w, h is the box each print sits in on the desktop board. tilt is in degrees.
export const prints = [
  { img: 'print-logo-launch', label: '', alt: 'Launch of the Future Calicut logo', x: 28, y: 37, w: 424, h: 266, iw: 400, ih: 242, tilt: 3, tape: 8, swipe: 2 },
  { img: 'card-future-calicut', label: 'Future Calicut, event pass', x: 490, y: 29, w: 240, h: 294, iw: 216, ih: 270, tilt: -4, tape: 1, swipe: 1 },
  { img: 'print-psycon-poster', label: 'PSYCON, event poster', x: 773, y: 25, w: 424, h: 291, iw: 400, ih: 267, tilt: -2.5, tape: 2.5, swipe: 4 },
  { img: 'future-calicut-event-pass', label: 'Future Calicut, logo on a cap', x: 38, y: 333, w: 240, h: 294, iw: 216, ih: 270, tilt: -5, tape: 0, swipe: 5 },
  { img: 'poster-curalyn', label: 'Curalyn, clinic poster', x: 296, y: 353, w: 240, h: 294, iw: 216, ih: 270, tilt: 4, tape: 9, swipe: 3 },
  { img: 'print-psycon-kit', label: 'PSYCON, event kit', x: 545, y: 346, w: 420, h: 288, iw: 396, ih: 264, tilt: 2.5, tape: 7.5, swipe: 6 },
  { img: 'poster-lumid-evo', label: 'Lumid Evo, launch poster', x: 984, y: 343, w: 240, h: 294, iw: 216, ih: 270, tilt: -5, tape: 0, swipe: 7 },
]

export const brandingPrices = [
  { title: 'Logo', text: 'With a starter brand kit', price: inr(price.logo) },
  { title: 'Brochure', text: 'Up to 8 pages', price: inr(price.brochure) },
  { title: 'Social posts', text: 'Set of 8', price: inr(price.social) },
  { title: 'One poster', text: 'For print or Instagram', price: inr(price.poster) },
]
