import React from 'react'
import { Link } from 'react-router-dom'
import "../App.css"
import Navbar from './Navbar'

const Home = () => {
  return (
    <div>
        <Navbar/>
       <div className='heading'>Select Your Name</div>
     <div className='name_container'>
      <Link to="/momina"> <button className='btn btn1'>Momina</button></Link>
      <Link to="/mohid"><button className='btn btn2'>Mohid</button></Link>
      <Link to="/rameen"><button className='btn btn3'>Rameen</button></Link>
      <Link to="/habiba"><button className='btn btn4'>Habiba</button></Link>
     </div>
    </div>
  )
}

export default Home
