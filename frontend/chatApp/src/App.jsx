import { useEffect, useState } from "react"
import ChatBar from "./ChatBar"
import ApiSetter from "./ApiSetter"
import NewSplash from "./NewSplash"
function App() {
  const [userId, setUserId] = useState("")
  const [freshUser, setFreshUser] = useState(false)
  useEffect(()=>{
    // let sessionUserId = sessionStorage.getItem("chatUserId")
    // if (!sessionUserId) {

    let sessionUserId = crypto.randomUUID();
    sessionStorage.setItem("chatUserId", sessionUserId)
    // }
    setFreshUser(true)
    setUserId(sessionUserId)
  }, [])
  return (
    <>
      <div className="min-h-screen bg-radial from-[#000409] to-[#010d1b]">
        {freshUser && (
          <NewSplash />
        )}
        <ApiSetter />
        <ChatBar userId={userId} />
      </div>
    </>
  )
}

export default App