import React, { useEffect, useState } from 'react'
import FrontendLayout from '../../layout/frontend/FrontendLayout'

function Home() {
      let [data, setData]=useState([])
        useEffect(()=>{
            fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=71`).then(a=>a.json()).then(b=>setData(b))
        },[])
  return (
     <>
     <FrontendLayout>
        <section>
            <div className="container">
                
                    {data.map((a)=>(
                        <div className="border border-danger text-center p-4 my-5">
                        <h1 className='fw-bold'>{a.title.rendered}</h1>
                        <img className='w-100' src={a.featured_image_src} alt="" />
                        </div>
                    ))}
                
            </div>
        </section>
     </FrontendLayout>
     </>
  )
}

export default Home