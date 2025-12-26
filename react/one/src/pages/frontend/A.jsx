import React, { createContext } from 'react'
import B from './B'

export let age = createContext()
function A() {
    return (
        <div>
            <age.Provider value="30">
            <h2>Provider</h2>
            <B />
            </age.Provider>
        </div>
    )
}

export default A