function MessageBubble({ text, sender }) {
  return (
    <div className={`flex ${sender === 'me' ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-xs rounded-2xl px-4 py-2 text-sm shadow
            ${sender === 'me' ? 'bg-blue-500 text-white' : 'bg-white text-gray-800'}`}>
            {text}
        </div>
    </div>
  )
}

export default MessageBubble