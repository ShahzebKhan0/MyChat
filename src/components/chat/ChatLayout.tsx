import ChatTopSection from '../common/ChatTopSection'
import MainChatSection from '../common/MainChatSection'
import ChatBottom from '../common/ChatBottom'

const ChatLayout = () => {
  return (
    <div className='flex flex-col items-center justify-center'>
        <ChatTopSection />
        <MainChatSection />
        <ChatBottom />
    </div>
  )
}

export default ChatLayout