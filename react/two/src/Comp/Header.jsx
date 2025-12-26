import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch(`https://bankingkhabar.com/wp-json/wp/v2/categories`).then(a=>a.json()).then(b=>setData(b))
    },[])
  return (
     <>
     <section className='py-2'>
        <div className="container">
    <div className="row">
        <div className="col-lg-3">
            <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2022/11/banking-logo.jpg" alt="" />
        </div>
        <div className="col-lg-7 offset-lg-2">
            <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2025/03/1000-by-100-new.gif" alt="" />
        </div>
    </div>
        </div>
     </section>


    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
  <div className="container">
    
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        {data.slice(0,8).map((a)=>(
             <li className="nav-item" key={a.id}>
          <Link className="nav-link" to={`/cat/${a.id}`}>{a.name}</Link>
        </li>
        ))}
       
       
         
      </ul>
       
    </div>
  </div>
</nav>

     </>
  )
}

export default Header