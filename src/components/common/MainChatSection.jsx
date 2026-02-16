import MessageBubble from "../chat/MessageBubble"
import ChatInput from "./ChatInput"

const MainChatSection = () => {
  return (
    <section className="w-full h-screen pt-19 px-5 h-screen overflow-y-auto">
        <MessageBubble />
       <ChatInput />
    </section>
  )
}

export default MainChatSection