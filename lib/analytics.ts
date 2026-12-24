// Cookie-free events. Nothing is sent until a tool (Plausible, Umami…) is
// added to the page and defines window.track. Never pass typed text here.
type Events = {
  whatsapp_click: { place: string; page: string }
  project_open: { project: string }
  test_site_submit: { page: string }
  game_start: Record<string, never>
  game_finish: { score: number }
  planner_send: { business: string; goal: number }
  quote_send: { total: number }
  call_click: { page: string }
  email_click: { page: string }
}
declare global {
  interface Window { track?: (name: string, props?: Record<string, string | number>) => void }
}
export function track<K extends keyof Events>(name: K, props: Events[K]) {
  if (typeof window !== 'undefined') window.track?.(name, props)
}
