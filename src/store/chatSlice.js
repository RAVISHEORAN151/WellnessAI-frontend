import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as aiService from '../services/aiService'
import { selectAssistantContext } from './selectors'

export const chatInitialState = {
  messages: [],          // [{ id, role: 'user' | 'assistant', text, createdAt }]
  status: 'idle',        // 'idle' | 'loading' | 'failed'
  error: null,
  insight: { text: '', status: 'idle', error: null },   // Dashboard card
  plan: { items: [], status: 'idle', error: null },     // Weekly plan card
}

export const sendMessage = createAsyncThunk('chat/send', async (text, { getState }) =>
  aiService.reply(text, selectAssistantContext(getState()))
)

// `condition` stops a second request while one is already running (React StrictMode runs effects twice)
export const fetchInsight = createAsyncThunk(
  'chat/insight',
  async (_, { getState }) => aiService.generateInsight(selectAssistantContext(getState())),
  { condition: (_, { getState }) => getState().chat.insight.status !== 'loading' }
)

export const fetchPlan = createAsyncThunk(
  'chat/plan',
  async (_, { getState }) => aiService.generateWeeklyPlan(selectAssistantContext(getState())),
  { condition: (_, { getState }) => getState().chat.plan.status !== 'loading' }
)

const chatSlice = createSlice({
  name: 'chat',
  initialState: chatInitialState,
  reducers: {
    addUserMessage: {
      reducer(state, action) {
        state.messages.push(action.payload)
      },
      prepare(text) {
        return { payload: { id: crypto.randomUUID(), role: 'user', text, createdAt: Date.now() } }
      },
    },
    clearChat(state) {
      state.messages = []
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // chat reply: pending -> fulfilled / rejected
      .addCase(sendMessage.pending, (s) => {
        s.status = 'loading'
        s.error = null
      })
      .addCase(sendMessage.fulfilled, (s, a) => {
        s.status = 'idle'
        s.messages.push({ id: crypto.randomUUID(), role: 'assistant', text: a.payload, createdAt: Date.now() })
      })
      .addCase(sendMessage.rejected, (s, a) => {
        s.status = 'failed'
        s.error = a.error.message ?? 'Something went wrong.'
      })
      // dashboard insight
      .addCase(fetchInsight.pending, (s) => {
        s.insight.status = 'loading'
        s.insight.error = null
      })
      .addCase(fetchInsight.fulfilled, (s, a) => {
        s.insight.status = 'idle'
        s.insight.text = a.payload
      })
      .addCase(fetchInsight.rejected, (s, a) => {
        s.insight.status = 'failed'
        s.insight.error = a.error.message ?? 'Something went wrong.'
      })
      // weekly plan
      .addCase(fetchPlan.pending, (s) => {
        s.plan.status = 'loading'
        s.plan.error = null
      })
      .addCase(fetchPlan.fulfilled, (s, a) => {
        s.plan.status = 'idle'
        s.plan.items = a.payload
      })
      .addCase(fetchPlan.rejected, (s, a) => {
        s.plan.status = 'failed'
        s.plan.error = a.error.message ?? 'Something went wrong.'
      })
  },
})

export const { addUserMessage, clearChat } = chatSlice.actions
export default chatSlice.reducer