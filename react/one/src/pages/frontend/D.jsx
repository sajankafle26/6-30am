import React, { createContext } from 'react'

export let data=createContext()
function D() {
  return (
    <div>
        <data.Provider value={4}>
            
        </data.Provider>
    </div>
  )
}

export default D