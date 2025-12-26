
import React from 'react'
import Header from '../Header'
import Footer from '../Footer'

function FrontendLayout({children}) {
  return (
     <>
     <Header/>
     {children}
     <Footer/>
     </>
  )
}

export default FrontendLayout