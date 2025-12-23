import { useState } from 'react'
import { BrowserRouter, Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'


function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <div className='container'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user" element={<User />} />
          <Route path="/train" element={<Train />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </div>     
    </BrowserRouter> 
   
  )
}

export default App
