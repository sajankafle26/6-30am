import React, { useReducer } from 'react'
let countReducer=(state,action)=>{
    switch(action.type)
    {
        case 'inc': return {count: state.count +1}
        case 'desc': return {count: state.count -1}
    }
}
function F() {
    let [state, dispatch]=useReducer(countReducer, {count: 10})
  return (
    <div>
        <h3>UseReducer</h3>
        {state.count}
        <button onClick={()=>dispatch({type: 'inc'})}>++</button>
         <button onClick={()=>dispatch({type: 'desc'})}>--</button>
    </div>
  )
}

export default F