import Sidebar from "./components/Sidebar"
import { useState } from "react"
import ChatHeader from './components/ChatHeader'
import MessageInput from './components/MessageInput'
import MessageBubble from './components/MessageBubble'

const initialMessages = [
  { id: 1, text: 'Hello there!', sender: 'other' },
  { id: 2, text: 'Hi! How are you?', sender: 'me' },
  { id: 3, text: 'I am doing well', sender: 'other' }
]

function App() {
  const [messages, setMessages] = useState(initialMessages)

  return (
    <div className="h-screen bg-gray-100 p-4">
      <div className="mx-auto flex h-full max-w-6x1 overflow-hidden rounded-x1 bg-white shadow-lg">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <ChatHeader />
          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-100 p-4">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                text={message.text}
                sender={message.sender}
              />
            ))}
          </div>
          <MessageInput setMessages={setMessages} />
        </div>
      </div>
    </div>
  )
}

export default App