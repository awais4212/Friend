import React from 'react'
import { Link } from 'react-router-dom'
import "../App.css"

const Navbar = () => {
  return (
    <div>
      <nav className='Navbar'>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <p>My Friends</p>
        </Link>
        <ul>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <li>Home</li>
          </Link>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar