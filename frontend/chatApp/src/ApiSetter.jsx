import React, { useState } from 'react'
import { Settings, UserStar } from 'lucide-react'
import { X } from 'lucide-react'

function ApiSetter() {
    const [menuOpen, setOpen] = useState(false)
  return (
    <>
    <button onClick={() => setOpen(true)} className='absolute top-5 left-5 z-50 flex items-center justify-center rounded-full bg-[#2C3C44] p-4 text-white transition-all duration-300 hover:rotate-90 hover:bg-zinc-700'>
        <Settings size={28} />
    </button>
    {menuOpen && (
    <div onClick={() => setOpen(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-md rounded-2xl bg-[#011936] p-8 text-white shadow-2xl">
        <button onClick={() => setOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
            <X size={24} />
        </button>
        <h2 className="mb-4 text-xl font-bold">API Configuration</h2>
        <input type="password" placeholder="Enter your API key" className="mb-6 w-full rounded-lg border-0 bg-gray-800 px-4 py-2 text-white outline-none focus:border-gray-500 focus:ring-0" />
        <button onClick={() => setOpen(false)} className="w-full rounded-lg bg-[#485b83] px-4 py-2 font-semibold hover:bg-zinc-700 transition-colors">
            Confirm
        </button>
        </div>
    </div>
    )}
    </>
  )
}

export default ApiSetter