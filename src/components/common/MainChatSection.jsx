import MessageBubble from "../chat/MessageBubble"

const MainChatSection = () => {
  return (
    <section className="bg-gray-950 pt-19 px-5 h-screen overflow-y-auto">
        <MessageBubble />
        <section className="chatInputSection">
            <input type="text" placeholder="Message..." className="p-3 w-20 border"/>
        </section>
    </section>
  )
}

export default MainChatSection