import { useState } from 'react'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0);  // change the value and see the result in the chrome. and this is a hook.

  //let counter = 0;


  let addValue = ()=>{
    if (counter<20){
      setCounter(counter + 1)
      setCounter(counter + 1)
      setCounter(counter + 1)
      setCounter(counter + 1)
      setCounter(counter + 1)
      // the output will be the same. which is (counter+1).
      // there wont be addition of all the five lines like (counter+1 times 5 as shown above.)
      // but the react and the fibre will make all the same looking lines of code as a bundle and make then function as a single line of code.
    }
    


  }

  let removeValue = ()=>{
    if (counter >= 1 ){
      setCounter(counter - 1)
    }
    
  }

  // as you can see when you click the button every value connected to counter changes automatically without need to call every element. ex"getElementById, document.querryselector, etc"
  // And this is why react is used.
  // To update the page and all the values, without reloading the whole page.

  // this is jsx code.
  return (
    <>
    <h1>hello</h1>
    <h2>counter value: {counter}</h2>
    <button onClick={addValue} >Add value: {counter}</button>
    <br/>
    <button onClick={removeValue} >Remove value: {counter}</button>
    <p>footer: {counter}</p>
    </>
  )
}

export default App
