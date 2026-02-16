import { DotIcon, MessageCircle, MoveLeftIcon, PhoneCallIcon } from "lucide-react"

const ChatTopSection = () => {
  return (
        <div className="h-15 w-full fixed inset-0 bg-grey/40 backdrop-blur-sm flex items-center justify-between px-6 py-4 border-b border-indigo-500">
        <section className="left w-auto flex justify-start gap-2 items-center">
            <MoveLeftIcon className="cursor-pointer"/>
            <div className="logoImage h-11 w-11 rounded-full bg-red-500 object-fill">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9nfydoSjZuiOuJwWJ-Bc8iljM0rHadD_88A&s" alt="" className="rounded-full"/>
            </div>
            <p className="userNameSection">Shahzeb Khan</p>
        </section>
        <section className="right w-auto flex justify-start gap-6 items-center">
            <PhoneCallIcon className="cursor-pointer"/>
            <MessageCircle className="cursor-pointer"/>
            <div className="dotSection cursor-pointer">
            <DotIcon size={8}/>
            <DotIcon size={8}/>
            <DotIcon size={8}/>
            </div>
        </section>
    </div>
  )
}

export default ChatTopSection
