import { inr, price, SITE } from './prices'

export type GoalNumber = 1 | 2 | 3 | 4
export type Goal = { chip: string; button: string; title: string; detail: string; plan: PlanCode }
type PlanCode = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7' | 'P8' | 'P9' | 'P10' | 'P11'

export const plans: Record<PlanCode, string> = {
  P1: 'A page with one clear call button.',
  P2: 'A page where booking is one WhatsApp message.',
  P3: 'A page that shows the way to your door.',
  P4: 'App screens that make people ask for a demo.',
  P5: 'App screens people want to download.',
  P6: 'App screens that make signing up easy.',
  P7: 'A page that gets parents to visit.',
  P8: 'A page that answers every admission question.',
  P9: 'A page that turns questions into enquiries.',
  P10: 'A page where signing up takes a minute.',
  P11: 'A page that makes your company easy to trust.',
}

const g = (chip: string, button: string, title: string, detail: string, plan: PlanCode): Goal => ({ chip, button, title, detail, plan })

export type Business = {
  key: string; label: string; sentence: string; name: string; headline: string; text: string
  scene: string; phone: string; colour: string; goals: [Goal, Goal, Goal]; all: string
}

const walk = 'One site for calls, bookings and walk-ins.'

export const businesses: Business[] = [
  { key: 'shop', label: 'Shop', sentence: 'a shop', name: 'Your shop', headline: 'New in this week', text: 'Cotton shirts and sarees, picked by hand.', scene: 'planner-shop-scene', phone: 'planner-shop-phone', colour: '#8a3b5c', all: walk, goals: [
    g('Calls', 'Call the shop', 'New call', 'Asking about a saree', 'P1'), g('Bookings', 'Reserve yours', 'New booking', 'Saree kept till 6 PM', 'P2'), g('Walk-ins', 'Find the shop', 'On the way', 'Coming to the shop', 'P3')] },
  { key: 'restaurant', label: 'Restaurant', sentence: 'a restaurant', name: 'Your restaurant', headline: 'Dinner is sorted', text: 'Meals on a banana leaf, and a table waiting.', scene: 'planner-restaurant-scene', phone: 'planner-restaurant-phone', colour: '#1f6b43', all: walk, goals: [
    g('Calls', 'Call to order', 'New call', 'Ordering dinner for 4', 'P1'), g('Bookings', 'Book a table', 'New booking', 'Table for 4, 8 PM', 'P2'), g('Walk-ins', 'Get directions', 'On the way', '15 minutes away', 'P3')] },
  { key: 'clinic', label: 'Clinic', sentence: 'a clinic', name: 'Your clinic', headline: 'See a doctor today', text: 'Pick a time before you leave home.', scene: 'planner-clinic-scene', phone: 'planner-clinic-phone', colour: '#1d62c4', all: walk, goals: [
    g('Calls', 'Call the clinic', 'New call', 'Asking for an evening slot', 'P1'), g('Bookings', 'Book a visit', 'New booking', 'Visit at 5:30 PM', 'P2'), g('Walk-ins', 'Find the clinic', 'On the way', 'Coming in now', 'P3')] },
  { key: 'resort', label: 'Resort', sentence: 'a resort', name: 'Your resort', headline: 'Wake up to the hills', text: 'Quiet rooms with the hills outside.', scene: 'planner-resort-scene', phone: 'planner-resort-phone', colour: '#176b74', all: walk, goals: [
    g('Calls', 'Call the front desk', 'New call', 'Asking about the weekend', 'P1'), g('Bookings', 'Check your dates', 'New booking', '2 nights, hill view', 'P2'), g('Walk-ins', 'Plan your route', 'On the way', 'Driving up now', 'P3')] },
  { key: 'startup', label: 'Startup or app', sentence: 'a startup', name: 'Your app', headline: 'Try it in a minute', text: 'One clear screen, one clear first step.', scene: 'planner-startup-scene', phone: 'planner-startup-phone', colour: '#1d43d8', all: 'Screens for the whole app, start to finish.', goals: [
    g('Demos', 'Book a demo', 'New demo', 'Tomorrow, 11 AM', 'P4'), g('Downloads', 'Get the app', 'New download', 'Someone just installed it', 'P5'), g('Sign-ups', 'Sign up free', 'New sign-up', 'Someone just joined', 'P6')] },
  { key: 'institute', label: 'Institute', sentence: 'an institute', name: 'Your institute', headline: 'Learn by doing', text: 'Small batches, and work you can show.', scene: 'planner-institute-scene', phone: 'story-photo-2023', colour: '#a14a12', all: 'One site for calls, visits and admissions.', goals: [
    g('Calls', 'Call the office', 'New call', 'Asking about the next batch', 'P1'), g('Visits', 'Plan a visit', 'New visit', 'Saturday, 10 AM', 'P7'), g('Admissions', 'Apply now', 'New application', 'For the next batch', 'P8')] },
  { key: 'travel', label: 'Travel', sentence: 'a travel company', name: 'Your travels', headline: 'Leave on Friday', text: 'Hills, backwaters, and no planning.', scene: 'planner-travel-scene', phone: 'planner-travel-phone', colour: '#0f6b5c', all: 'One site for calls, bookings and enquiries.', goals: [
    g('Calls', 'Call us', 'New call', 'Asking about Wayanad', 'P1'), g('Bookings', 'Book this trip', 'New booking', '4 people, this Friday', 'P2'), g('Enquiries', 'Ask about dates', 'New enquiry', 'Family trip in January', 'P9')] },
  { key: 'events', label: 'Events', sentence: 'an events company', name: 'Your events', headline: 'Your day, handled', text: 'From the first chair to the last guest.', scene: 'planner-events-scene', phone: 'planner-events-scene', colour: '#8a3a63', all: 'One site for calls, bookings and sign-ups.', goals: [
    g('Calls', 'Call the team', 'New call', 'Asking about a wedding', 'P1'), g('Bookings', 'Check your date', 'New booking', '14 February, 300 guests', 'P2'), g('Sign-ups', 'Save my seat', 'New sign-up', '2 seats saved', 'P10')] },
  { key: 'company', label: 'Company', sentence: 'a company', name: 'Your company', headline: 'See what we do', text: 'Clear work, clear people to talk to.', scene: 'planner-company-scene', phone: 'planner-company-phone', colour: '#1f3a5f', all: 'One site for calls, meetings and enquiries.', goals: [
    g('Calls', 'Call the office', 'New call', 'Asking for a quote', 'P1'), g('Meetings', 'Book a meeting', 'New meeting', 'Monday, 3 PM', 'P11'), g('Enquiries', 'Ask for a quote', 'New enquiry', 'Needs a quote this week', 'P9')] },
  { key: 'other', label: 'Other', sentence: '', name: 'Your business', headline: 'Made for your work', text: 'Tell me what you do, I’ll plan the page.', scene: 'planner-company-scene', phone: 'story-photo-2024', colour: '#1d43d8', all: walk, goals: [
    g('Calls', 'Call now', 'New call', 'Asking about your work', 'P1'), g('Bookings', 'Book a slot', 'New booking', 'Tomorrow, 11 AM', 'P2'), g('Walk-ins', 'Find us', 'On the way', 'Coming in now', 'P3')] },
]

export const ALL = 'All of these'

export const priceLines = {
  app: `App UI/UX design from ${inr(price.app)}.`,
  one: `From ${inr(SITE.simple.build)}, designed and built.`,
  all: `From ${inr(SITE.business.build)}, designed and built.`,
}
