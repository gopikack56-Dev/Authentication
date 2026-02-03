import { useState } from 'react'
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
