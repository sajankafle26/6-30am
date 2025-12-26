import React, { useContext } from 'react'
import { age } from './A'

function B() {
    let data=useContext(age)
  return (
    <div>
        <h2>Customer {data}</h2>
    </div>
  )
}

export default B