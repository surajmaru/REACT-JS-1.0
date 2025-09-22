import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)

  let obj = {
    name:"suarj",
    age:20
  }

  let arr =[1,2,3,]

  return (
    <>

    <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4' >hello dosto</h1>

    {/* this below line is very important, read it and understand the code */}
    <Card  userName={arr} text={obj.name} />
    <Card  userName="jay"  text="visit me" /> {/* these are called as props. */}

  
    </>
  )
}

export default App


    {/* today 4/4/25:- we configured tailwind and learned what is props. */}
