import { useEffect, useState } from "react"
import ChatBar from "./ChatBar"
import ApiSetter from "./ApiSetter"
function App() {
  const [userId, setUserId] = useState("")

  useEffect(()=>{
    let sessionUserId = sessionStorage.getItem("chatUserId")
    if (!sessionUserId) {
      sessionUserId = crypto.randomUUID();
      sessionStorage.setItem("chatUserId", sessionUserId)
    }
    setUserId(sessionUserId)
  }, [])
  return (
    <>
      <div className="min-h-screen bg-radial from-[#000409] to-[#010d1b]">
        <ApiSetter />
        <ChatBar userId={userId} />
      </div>
    </>
  )
}

export default App