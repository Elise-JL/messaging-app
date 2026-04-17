import { useState } from 'react';

function MessageInput({ setMessages }) {
    const [input, setInput] = useState('')

    const handleSend = () => {
        if (input.trim() === '') return

        const newMessage = {
            id: Date.now(),
            text: input,
            sender: "me"
        }

        setMessages((prev) => [...prev, newMessage])
        setInput('');
    }
    return (
        <div className="border-t border-gray-200 bg-white p-4">
            <div className="flex gap-2">
                <input type="text" placeholder="Type a message..."
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button onClick={handleSend} className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
                    Send
                </button>
            </div>
        </div>
    )
}

export default MessageInput