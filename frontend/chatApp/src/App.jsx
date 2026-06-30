import { useState } from "react"
import ChatBar from "./ChatBar"
import ApiSetter from "./ApiSetter"
function App() {

  return (
    <>
      <div className="min-h-screen bg-[radial-gradient(circle_at_50%_50%,_#010d1b,_#000409)]">
        <ApiSetter/>
        <ChatBar />
      </div>
    </>
  )
}

export default App