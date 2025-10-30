import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Services from './component/UI Pages/Services/Services.jsx'
import Home from './component/UI Pages/Home/Home.jsx'
import About from './component/UI Pages/About/About.jsx'
import Portfolio from './component/UI Pages/Portfolio/Portfolio.jsx'
import Career from './component/UI Pages/Careers/Career.jsx'
import Blogs from './component/UI Pages/Blogs/Blogs.jsx'
import Contact from './component/UI Pages/Contact/Contact.jsx'

const router=createBrowserRouter([
  {
    path:'/',
    element:<><App/></>,
    children:[
    {path:'/',element:<><Home/></>},
    {path:'/about',element:<><About/></>},
    {path:'/services',element:<Services/>},
    {path:'/portfolio',element:<Portfolio/>},
    {path:'/career',element:<Career/>},
    {path:'/blogs',element:<Blogs/>},
    {path:'/contact',element:<Contact/>},
    
    
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
