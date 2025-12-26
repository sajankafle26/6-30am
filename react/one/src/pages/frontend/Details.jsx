import React from 'react'
import FrontendLayout from '../../Layout/FrontendLayout'
import { useParams } from 'react-router-dom'
import { productList } from '../../Data'

function Details() {
  let {productId}=useParams()
  let data = productList.find((a)=>a.id==productId)
    return (
    <>
    <FrontendLayout>
        <div className="container">
<h2>{data.title}</h2>
<img src={data.thumbnail} alt="" />
<p>{data.description}</p>
</div>
    </FrontendLayout>
    </>
  )
}

export default Details