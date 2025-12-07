import { useState } from 'react'
import './App.css'
import {Routes, Route, Link} from "react-router-dom"
import Mohid from './Component/Mohid'
import Rameen from './Component/Rameen'
import Momina from './Component/Momina'
import Habiba from './Component/Habiba'
import Home from './Component/Home'

function App() {
  return (
    <>
     <Routes>
      <Route path="/" element={<Home />} /> 
      <Route path="/mohid" element={<Mohid />} /> 
      <Route path="/momina" element={<Momina/>}/>
      <Route path="/habiba" element={<Habiba/>}/>
      <Route path="/rameen" element={<Rameen/>}/>
      <Route path="/rameen" element={<Rameen/>}/>
     </Routes>
    </>
  )
}

export default App