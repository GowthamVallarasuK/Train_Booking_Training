import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
      <h2>Train Booking</h2>
      <div>
          <Link to="/">Home</Link>
          <Link to="/user">User</Link>
          <Link to="/train">Train</Link>
          <Link to="/booking">Booking</Link>            
      </div>
    </nav> 
  )
}

export default Navbar
