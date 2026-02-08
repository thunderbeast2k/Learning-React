import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed, setnumberAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const [charAllowed, setCharAllowed] = useState(false)

  //useRef hook
  const passwordRef = useRef(null)
  
  
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (numberAllowed)  str += "0123456789"
    if (charAllowed)  str += "!@#$%^&*()_+"
   
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)

      pass += str.charAt(char)
    }

    setPassword(pass)


  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordtoclipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,999);
    window.navigator.clipboard.writeText(password)
  }, [password])
   
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
  
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
      <h1 className='text-white text-xl font-bold text-center my-3'>Password Generator</h1>
     <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-white">
      <input 
      type="text" 
      value={password}
       className="outline-none w-full p-1 px-3"
       placeholder="Password"
        readOnly
        ref={passwordRef}
       />
       <button
       onClick={copyPasswordtoclipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
        >copy</button>
      </div>  
      <div className='flex text-sm gap-x-1'>
        <input type="range" 
        min={6}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e) => setlength(e.target.value)}
        />
        <label>Length:{length}</label>
        <div>
          <input type="checkbox"
           id='number'
           checked={numberAllowed}
           onChange={(e) => setnumberAllowed(e.target.checked)}
           />
          <label htmlFor='number'>Numbers</label>
        </div>
        <div>
          <input type="checkbox"
           id='char'           
           checked={charAllowed}
           onChange={(e) => setCharAllowed(e.target.checked)}
           />
          <label htmlFor='char'>Characters</label>
        </div> 
      </div>
    </div>
    
  )
}

export default App
