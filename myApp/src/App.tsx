import React from 'react'
import { Outlet } from '../node_modules/react-router-dom/dist/index'
import { Toaster } from 'react-hot-toast';


const App = () => {
  return (
    <> 
    <Toaster position="top-right" />

    <Outlet />
    </>
  )
}

export default App
