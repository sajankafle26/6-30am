import React, { useState } from 'react'

function G() {
    let [input, setInput]=useState('sajan')
    let efg=(e)=>{
        e.preventDefault()
        console.log(input)
    }
  return (
    <div>
        <h2>{input}</h2>
        <form onSubmit={efg}>
            <input type='text' name='fname' onChange={(e)=>setInput(e.target.value)}/>
            <button>Send</button>
        </form>
    </div>
  )
}

export default G