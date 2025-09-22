import Something from "./ex"
// here the function first alphabet should be capital.
// file extension should be compoulsory jsx.
// in vite.
//and also use fragments.  <>

function App() {

let username = "yoyoyoyoyoyoyoyooyoyoyo"


  //this is JSX.
  return (
<>  (//fragments.)
    <p>hello</p>
    <Something/> //in jsx we can only one element but we can over come that by putting all the tags in one single tag. and that tag can be empty. "<></>" called fragment.
    <h1>namaste!  {username}</h1>
    </>
)
}

export default App
