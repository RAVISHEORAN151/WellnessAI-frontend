
import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ChatWindow from '../components/assistant/ChatWindow'
import InsightCard from '../components/assistant/InsightCard'
import WeeklyPlanCard from '../components/assistant/WeeklyPlanCard'
import SuggestionChips from '../components/assistant/SuggestionChips'
import { addUserMessage, sendMessage } from '../store/chatSlice'

export default function Assistant() {
  const dispatch = useDispatch()

  const messages = useSelector((s) => s.chat.messages)
  const status = useSelector((s) => s.chat.status)

  const handleSend = useCallback(
    (text) => {
      dispatch(addUserMessage(text))
      dispatch(sendMessage(text))
    },
    [dispatch]
  )

  const handleRetry = useCallback(() => {
    const last = [...messages].reverse().find((m) => m.role === 'user')
    if (last) dispatch(sendMessage(last.text))
  }, [dispatch, messages])

  return (
    <div className="
      grid grid-cols-1 gap-5
      xl:h-[calc(100dvh-7rem)]
      xl:min-h-[34rem]
      xl:grid-cols-[minmax(0,2fr)_minmax(17rem,1fr)]
    ">

      {/* Chat Window */}
      <div className="
        h-[32rem] min-h-0 min-w-0
        xl:h-auto
      ">
        <ChatWindow
          onSend={handleSend}
          onRetry={handleRetry}
        />
      </div>

      {/* Right Sidebar */}
      <div className="
        flex min-h-0 min-w-0 flex-col gap-3
        xl:overflow-hidden
      ">

        {/* Suggestions */}
        <div className="shrink-0">
          <SuggestionChips
            onPick={handleSend}
            disabled={status === 'loading'}
          />
        </div>

        {/* Insights */}
        <div className="shrink-0">
          <InsightCard />
        </div>

        {/* Weekly Plan */}
        <div className="min-w-0 xl:min-h-0 xl:flex-1 [&>*]:xl:h-full">
          <WeeklyPlanCard />
        </div>

      </div>
    </div>
  )
}
