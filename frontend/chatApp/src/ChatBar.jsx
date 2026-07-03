import React, { useState } from 'react'
import { Divide, Send, Space } from 'lucide-react'
import logo from '../Assets/Logo.svg'

function ChatBar({userId}) {
    const [newLanding, setNewLanding] = useState(true)
    const [inputMessage, setInputMessage] = useState("")
    const [message, setMessage] = useState([])

    const sendChatMessage = async () =>{
        if (!inputMessage.trim()) return;
        if (newLanding){
            setNewLanding(false)
        }
        const toSend = inputMessage;
        setInputMessage("")
        try {
            const response = await fetch("http://localhost:8000/api/chat",{
                method: "POST",
                headers: {
                    "Content-Type":"application/json",
                },
                body: JSON.stringify({userId, msg: toSend}),
            })
            const data = await response.json()
            setMessage((prev) => [...prev, data])
        } catch (error) {
            console.error(error)
        }
    }
    if (!newLanding) {
    return (
        <div className='bg-linear-to-r from-[#000409] via-[#03162c] to-[#000409] h-screen w-screen'>
            <div className='flex justify-center'>
                <div className='w-[90%] h-screen'>

                </div>
                <div className="absolute bottom-[5%] z-10 bg-[#2C3C44] items-end w-full max-w-2xl mx-5 md:mx-0 rounded-4xl text-2xl shadow-black px-1 py-1 shadow-2xl flex">
                    <textarea value={inputMessage} onKeyDown={(e) => {if(e.key === 'Enter'){sendChatMessage()}}} onChange={(e) => setInputMessage(e.target.value)} placeholder='Type your prompt' rows="1" className="field-sizing-content mx-7 my-6 w-full max-h-32 resize-none whitespace-pre-wrap overflow-y-auto border-0 text-white outline-none focus:ring-0"></textarea>
                    <button onClick={sendChatMessage} className="rounded-full m-2 mb-2 md:mb-3 p-4 md:p-4 text-gray-300 bg-[#485b83] hover:bg-zinc-700 hover:text-white transition-colors">
                        <Send />
                    </button>
                </div>
            </div>
        </div>
    )
    }

    return (
    <div className="relative flex min-h-screen flex-col items-center justify-end px-5 pb-10 md:flex-col md:justify-center md:pb-0 md:gap-8">
        <img className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-xs md:static md:translate-x-0 md:translate-y-0 h-auto object-contain" src={logo} />
        
        <div className="z-10 bg-[#2C3C44] items-end w-full max-w-2xl mx-5 md:mx-0 rounded-4xl text-2xl shadow-black px-1 py-1 shadow-2xl flex">
            <textarea value={inputMessage} onKeyDown={(e) => {if(e.key === 'Enter'){sendChatMessage()}}} onChange={(e) => setInputMessage(e.target.value)} placeholder='Type your prompt' rows="1" className="field-sizing-content mx-7 my-6 w-full max-h-32 resize-none whitespace-pre-wrap overflow-y-auto border-0 text-white outline-none focus:ring-0"></textarea>
            <button onClick={sendChatMessage} className="rounded-full m-2 mb-2 md:mb-3 p-4 md:p-4 text-gray-300 bg-[#485b83] hover:bg-zinc-700 hover:text-white transition-colors">
                <Send />
            </button>
        </div>
    </div>
    )
    }

    export default ChatBar