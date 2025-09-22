
// 7/4/25 in react we use diffrent and various HOOKS and made a random password generator. 


import { useState, useCallback,useEffect,useRef } from 'react'

function App() {
const [length, setLength] = useState(8)
const [numberAllowed, setNumberAllowed] = useState(false)
const [charAllowed, setCharAllowed] = useState(false)
const [password, setPassword] = useState("")


// useref hook

const passwordRef = useRef( null); // another hook.

const passwordGen = useCallback(()=>{ //this is new hook called (useCallback).
let pass =""
let str= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"


if(numberAllowed) str += "0123456789"
if(charAllowed) str += "!@#$%^&*(){}[]"

for (let i =1; i<= length; i++){

let char = Math.floor(Math.random()* str.length +1)
pass += str.charAt(char);
}

setPassword(pass)

},[length, numberAllowed,charAllowed, setPassword])

const copyPasswordToClipboard  = useCallback(()=>{

  
passwordRef.current?.select();
passwordRef.current?.setSelectionRange(0,100);
  window.navigator.clipboard.writeText(password)

}, [password])

useEffect(()=>{passwordGen()}, [length, numberAllowed, charAllowed,passwordGen]) // this is also a new hook. read its documentation.


return (
    <>

  <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800" >

<h1 className="text-white text-center my-3" >Password generator</h1>
    <div className="flex shadow rounded-lg overflow-hidden mb-4" >
      <input 
      type="text"
      value={password}
      className="outline-none w-full py-1 px-3 bg-white " 
      placeholder="password"
      readOnly
      ref={passwordRef}
      
      />



      <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer ' onClick={copyPasswordToClipboard} >  Copy</button>


    </div>



    <div className='flex text-sm gap-x-2'  >
      <div className='flex items-center gap-x-1' >
        <input type="range" min={6}  max={100} value={length}  className="cursor-pointer "  onChange={(e)=>{setLength(e.target.value)}} />

        <label >Length: {length}</label>
      </div>


    <div className='flex items-center gap-x-1' >
    <input type="checkbox" defaultChecked={numberAllowed} id="numberInput"   onChange={()=>{setNumberAllowed((prev)=> !prev);

    }} />
    <label htmlFor='numberInput' >Numbers</label>

    </div>

    <div className='flex items-center gap-x-1' >

      <input   type='checkbox' defaultChecked={charAllowed} id='characterInput' onChange={()=>{setCharAllowed((prev)=>!prev);
    }}    />
    <label htmlFor='characterInput' >Characters</label>


    </div>


    </div>
  </div>

   </>
  )
}

export default App
