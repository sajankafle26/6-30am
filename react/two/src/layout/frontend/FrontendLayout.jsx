import React from 'react'
import Header from '../../Comp/Header'
import Footer from '../../Comp/Footer'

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