import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contactus/ContactUs.jsx'
import User from './components/User/User.jsx'
import Github, { githubInfoLoader } from './components/Github/Github.jsx'
import Sample from './components/Sample/Sample.jsx'
import Something from './components/something/Something.jsx'

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Layout/>,
//     children: [
//       {
//         path: "",
//         element: <Home/>
//       },{
//         path: "about",
//         element: <About/>
//       },
//       {
//         path:"contact",
//         element: <Contact/>
//       }
//     ]
//   }
// ])


const router  = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='' element={<Home/>} />
       
      <Route path='about' element={<About/>} >

          <Route path='something'  element={<Something/>} />

      </Route>
      
        <Route path='about/sample' element={<Sample/>} />
         
      
      <Route path='contact' element={<Contact/>} />
      
      <Route path='user/:userid' element={<User/>} />
      <Route
      loader={githubInfoLoader} 
      path='github' 
      element={<Github/>} />

    </Route>

  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>

  <RouterProvider router={router} />


  </StrictMode>,
)
