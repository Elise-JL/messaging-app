function ChatHeader() {
    return (
        <div className="flex items-center justify-between border-b border-gray-200 p-4">
            <div className="flex flex-col items-start">
                <h2 className="text-lg font-bold text-gray-800">
                    John Doe
                </h2>
                <p className="text-sm text-green-500">
                    Online
                </p>
            </div>
        </div>
    )
}

export default ChatHeader