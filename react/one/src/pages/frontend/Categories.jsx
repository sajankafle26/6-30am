import React from 'react'
import FrontendLayout from '../../Layout/FrontendLayout'
import { productList } from '../../Data'
import { Link, useParams } from 'react-router-dom'

function Categories() {
    let {categoryId}=useParams()
    let filter= productList.filter((a)=>a.category==categoryId)
  return (
    <>
    <FrontendLayout>

          <div className="container">
            <h2>Category {categoryId} </h2>
            <div className="row">
         {filter.map((a)=>(
           <div className="col-lg-3">
            <div className="shadow p-2">
                <Link to={`/details/${a.id}`}>
                <img className="w-100" src={a.thumbnail} alt="" />
                </Link>
             <h5>{a.title}</h5>
             <button className='btn btn-primary'>Add to Cart</button>
              </div>
              </div>

         ))}
             
            </div>
          </div>
    </FrontendLayout>
    </>
  )
}

export default Categories