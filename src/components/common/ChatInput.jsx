import SendButton from "./buttons/SendButton"


const ChatInput = () => {
    return (
        <section className="chatInputSection px-2 py-1 w-1/2 border border-indigo-500 hover:border-indigo-400 rounded-xl flex items-center absolute ">
            <input type="text" placeholder="Message..." className="p-3 w-full outline-none" />
            <SendButton />
        </section>
    )
}

export default ChatInput