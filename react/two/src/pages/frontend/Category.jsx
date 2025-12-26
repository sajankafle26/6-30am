import React, { useEffect, useState } from 'react'
import FrontendLayout from '../../layout/frontend/FrontendLayout'
import { useParams } from 'react-router-dom'

function Category() {
    let {cid}=useParams()
     let [data, setData]=useState([])
            useEffect(()=>{
                fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`).then(a=>a.json()).then(b=>setData(b))
            },[cid])
  return (
    <>
    <FrontendLayout>
    <section>
        <div className="container">
            <h2>category</h2>
            <div className="row">
             {data.map((a)=>(
                <div className='col-lg-3' key={a.id}>
                        <div className="shadow p-2">
                        <img className='w-100' src={a.featured_image_src} alt="" />
                        <p className='fw-bold'>{a.title.rendered}</p>
                        </div>
                </div>
             ))}
             </div>
        </div>
    </section>
    </FrontendLayout>
    </>
  )
}

export default Category