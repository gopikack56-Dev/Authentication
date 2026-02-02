import { useState } from 'react'
import reactLogo from './assets/react.svg'
import { BrowserRouter } from 'react-router-dom';
import Auth from './Components/Auth';



function App() {

  return (
    <>

      <BrowserRouter>

        <Auth />
      </BrowserRouter>


    </>
  )
}

export default App
