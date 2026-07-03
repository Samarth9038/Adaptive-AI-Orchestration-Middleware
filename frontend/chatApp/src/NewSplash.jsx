import React, { useState } from 'react'

function NewSplash() {
    const [splashOpen, setOpen] = useState(true)
  return (
    <>
    {/* <button onClick={() => setOpen(true)} className='absolute top-5 left-5 z-50 flex items-center justify-center rounded-full bg-[#2C3C44] p-4 text-white transition-all duration-300 hover:rotate-90 hover:bg-zinc-700'>
        <Settings size={28} />
    </button> */}
    {splashOpen && (
    <div onClick={() => setOpen(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="flex flex-col items-center relative w-full max-w-md rounded-2xl bg-[#011936] p-8 text-white shadow-2xl">
        
        <h2 className="mb-4 text-xl font-bold">Welcome to ChatArc</h2>

        <h2 className='text-xl mt-1 font-bold text-gray-300 min-w-[3ch]'>This is an intelligent middleware sitting between your gemini API and chat interface.
            This interface automatically handles chat history and context management and gives complete control over safety filtering to filter out any unsafe prompts
            before it reaches the API servers saving tokens on content which the model would naturally restrict. A custom trained encoder only model decides based on user input parameters.
        </h2>
        <h2 className='text-xl mt-1 font-bold text-red-500 min-w-[3ch]'>Note:</h2>
        <h1 className='text-xl text-red-500 min-w-[3ch]'>This does not control the safety settings of the main LLM model running, settings any interface only controls the middleware.</h1>
        <button onClick={() => setOpen(false)} className="bottom-4 bg-blue-900 rounded-xl text-white text-xl py-2 px-5 text-gray-400 hover:text-white transition-colors">
            Confirm
        </button>

        </div>
    </div>
    )}
    </>
  )
}

export default NewSplash