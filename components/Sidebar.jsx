import chats from "../data/chats";

function Sidebar() {
    return (
        <div className="w-80 border-r border-gray-200 bg-gray-50">
            <div className="border-b border-gray-200 p-4">
                <h2 className="text-xl font-bold text-gray-800">Messages</h2>
            </div>
            <div className="overflow-y-auto">
                {chats.map((chat) => (
                    <div key={chat.id} className="flex cursor-pointer items-center gap-3 border-b border-gray-100 p-4 hover:bg-gray-100">
                        <div className="relative">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 font-bold text-white">
                                {chat.name.charAt(0)}
                            </div>
                            {chat.online && 
                                (<span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500">
                                </span>)}
                        </div>
                        <div className="flex flex-col items-start">
                            <h3 className="font-semibold text-gray-800">{chat.name}</h3>
                            <p className="text-sm text-gray-500">{chat.lastMessage}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Sidebar