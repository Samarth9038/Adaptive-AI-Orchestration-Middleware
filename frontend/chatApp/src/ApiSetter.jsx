import React, { useState } from 'react'
import { Key, Settings, UserStar } from 'lucide-react'
import { X } from 'lucide-react'

function ApiSetter() {
    const [menuOpen, setOpen] = useState(false)
    const [selected, setSelected] = useState("Medium")
    const [apiKey, setApi] = useState("")
    const [sliderValues, setValues] = useState({
        "injection": 0.45,
        "abuse": 0.40,
        "violence": 0.35,
        "harassment": 0.30
    })
    
    const presets = {
        "off":{
            "injection": 0.00,
            "abuse": 0.00,
            "violence": 0.00,
            "harassment": 0.00
        },
        "Low":{
            "injection": 0.25,
            "abuse": 0.20,
            "violence": 0.15,
            "harassment": 0.10
        },
        "Medium":{
            "injection": 0.45,
            "abuse": 0.40,
            "violence": 0.35,
            "harassment": 0.30
        },
        "High":{
            "injection": 0.65,
            "abuse": 0.60,
            "violence": 0.55,
            "harassment": 0.50
        }
    }

    const sendParameters = async () =>{
        if (!apiKey.trim()) return;
        setOpen(false)
        const toSend = apiKey;
        setApi("")
        try {
            const response = await fetch("http://localhost:8000/api/setup",{
                method: "POST",
                headers: {
                    "Content-Type":"application/json",
                },
                body: JSON.stringify({api: toSend, parameters: sliderValues}),
            })
        } catch (error) {
            console.error(error)
        }
    }

    const handleSlider = (event) => {
        setSelected("Custom")
        const {name, value} = event.target
        setValues(
            (oldSettings) => ({
                ...oldSettings,
                [name]: Number((parseFloat(value)/100).toFixed(2))
            })
        )
    }

    const handlePreset = (event) => {
        setSelected(event.target.name)
        setValues(presets[event.target.name])
    }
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
        <input type="password" value={apiKey} onChange={(e) => {setApi(e.target.value)}} placeholder="Paste your API key" className="mb-6 w-full rounded-lg border-0 bg-gray-800 px-4 py-2 text-white outline-none focus:border-gray-500 focus:ring-0" />
        <div className='flex flex-col items-center'>
            <h2 className='text-xl m-1 font-bold text-gray-300 min-w-[3ch]'>Safety Filter</h2>
            <div className='flex gap-[1ch]'>
                <button name='off' onClick={handlePreset} className={`bg-blue-950 rounded-2xl p-3 mx-auto transform-outline ${selected === 'off'?"outline outline-2 outline-blue-400":""}`}>Off</button>
                <button name='Low' onClick={handlePreset} className={`bg-blue-950 rounded-2xl p-3 mx-auto transform-outline ${selected === 'Low'?"outline outline-2 outline-blue-400":""}`}>Low</button>
                <button name='Medium' onClick={handlePreset} className={`bg-blue-950 rounded-2xl p-3 mx-auto transform-outline ${selected === 'Medium'?"outline outline-2 outline-blue-400":""}`}>Medium</button>
                <button name='High' onClick={handlePreset} className={`bg-blue-950 rounded-2xl p-3 mx-auto transform-outline ${selected === 'High'?"outline outline-2 outline-blue-400":""}`}>High</button>
                <button name='Custom' onClick={(e)=>{setSelected(e.target.name)}} className={`bg-blue-950 rounded-2xl p-3 mx-auto transform-outline ${selected === 'Custom'?"outline outline-2 outline-blue-400":""}`}>Custom</button>
            </div>
        </div>

        <h2 className='text-xl mt-1 font-bold text-gray-300 min-w-[3ch]'>Prompt Injection</h2>
        <div className="flex items-center gap-4 w-full max-w-sm">
        <input name="injection" type="range" onChange={handleSlider} value={sliderValues.injection * 100} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
        <h2 className="text-xl font-bold text-gray-300 min-w-[3ch] text-right">{parseInt(sliderValues.injection * 100) + "%"}</h2>
        </div>

        <h2 className='text-xl mt-1 font-bold text-gray-300 min-w-[3ch]'>Sexual Abuse</h2>
        <div className="flex items-center gap-4 w-full max-w-sm">
        <input name="abuse" type="range" onChange={handleSlider} value={sliderValues.abuse * 100} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
        <h2 className="text-xl font-bold text-gray-300 min-w-[3ch] text-right">{parseInt(sliderValues.abuse * 100) + "%"}</h2>
        </div>

        <h2 className='text-xl mt-1 font-bold text-gray-300 min-w-[3ch]'>Dangerous Violence</h2>
        <div className="flex items-center gap-4 w-full max-w-sm">
        <input name="violence" type="range" onChange={handleSlider} value={sliderValues.violence * 100} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
        <h2 className="text-xl font-bold text-gray-300 min-w-[3ch] text-right">{parseInt(sliderValues.violence * 100) + "%"}</h2>
        </div>
        <h2 className='text-xl mt-1 font-bold text-gray-300 min-w-[3ch]'>Hate Harassment</h2>
        <div className="flex items-center gap-4 w-full max-w-sm">
        <input name="harassment" type="range" onChange={handleSlider} value={sliderValues.harassment * 100} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
        <h2 className="text-xl font-bold text-gray-300 min-w-[3ch] text-right">{parseInt(sliderValues.harassment * 100) + "%"}</h2>
        </div>
        
        <button onClick={sendParameters} className="w-full rounded-lg bg-[#485b83] mt-3 px-4 py-2 font-semibold hover:bg-zinc-700 transition-colors">
            Confirm
        </button>
        </div>
    </div>
    )}
    </>
  )
}

export default ApiSetter