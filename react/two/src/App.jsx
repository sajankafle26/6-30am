import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/frontend/Home'
import Category from './pages/frontend/Category'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/cat/:cid' element={<Category/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App