import React, { useEffect, useRef } from 'react'

function C() {
    let abc=useRef(null)
    useEffect(()=>{
        abc.current.focus()
    },[])
  return (
    <div>
        <h2>useRef</h2>
        <input type="text" ref={abc} />
    </div>
  )
}

export default C