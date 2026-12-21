import { api } from './api'

// returns a string
export const reply = async (text) =>
  (await api('/assistant/reply', { method: 'POST', body: { text } })).text

// returns a string
export const generateInsight = async (refresh) =>
  (await api(`/assistant/insight${refresh ? '?refresh=1' : ''}`)).text

// returns [{ day, activity, tip }]
export const generateWeeklyPlan = async () => (await api('/assistant/plan')).items