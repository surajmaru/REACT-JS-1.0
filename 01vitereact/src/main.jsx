import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'
// import {jsx as _jsx} from "react/jsx-runtime"

function Myapp(){
    return[

        <div>

            <h1>custom app</h1>
        </div>
    ]
}


// let reactElement = {
//     type: 'a',
//     props:{
//         href:'https://google.com',
//         target: '_blank'
//     },
//     childern:'Click me to visit google'
// }


let anotherElement = (
    <a href='https://google.com' target='_blank' >  visit google</a>
)

let user = "something"

let reactElement = React.createElement(
    'a',
    {href:'https://google.com', target: '_blank'},
    'click me to visit google',
    user
)

createRoot(document.getElementById('root')).render(

anotherElement
/* < App /> */
//  reactElement

)
