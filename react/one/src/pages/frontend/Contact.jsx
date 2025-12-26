import React, { useEffect, useState } from 'react'
import FrontendLayout from '../../Layout/FrontendLayout'

function Contact() {
   let [data, setData]=useState([])
   useEffect(()=>{
      document.title='hi'
         fetch('https://dummyjson.com/products').then(a=>a.json()).then(b=>setData(b.products))
   },[])
  return (
     <>
     <FrontendLayout>
        <h2>Contact Us</h2>
        {data.map(a=><li key={a.id}>{a.title}</li>)}
     </FrontendLayout>
     </>
  )
}

export default Contact