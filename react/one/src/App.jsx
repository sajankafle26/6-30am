import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/frontend/Home'
import About from './pages/frontend/About'
import Contact from './pages/frontend/Contact'
import Categories from './pages/frontend/Categories'
import Details from './pages/frontend/Details'
import A from './pages/frontend/A'
import C from './pages/frontend/C'
import D from './pages/frontend/D'
import F from './pages/frontend/F'
import G from './pages/frontend/G'

function App() {
  return (
    <>
    <G/>
    <F/>
    <D/>
    <C/>
    <A/>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/category/:categoryId' element={<Categories/>}/>
          <Route path='/details/:productId' element={<Details/>}/>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App