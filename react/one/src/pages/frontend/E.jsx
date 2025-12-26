import React, { useContext } from 'react'
import { data } from './D'

function E() {
    let value=useContext(data)
  return (
    <div>
        <h3>Reciver: {value}</h3>
    </div>
  )
}

export default E