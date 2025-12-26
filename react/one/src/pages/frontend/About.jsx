import React, { useState } from 'react'
import FrontendLayout from '../../Layout/FrontendLayout'

function About() {
   let [count, setCount]=useState(10)
   let [active, setActive]=useState(true)
  return (
     <>
     <FrontendLayout>
        <h2>About Us page</h2>
        <h2 className={active ? '': 'd-none'}>UseState Hook {count}</h2>
        <button onClick={()=>setCount(count+1)}>++</button>
        <button onClick={()=>setActive(!active)}>toggle</button>
     </FrontendLayout>
     </>
  )
}

export default About