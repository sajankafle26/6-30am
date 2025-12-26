import React from 'react'
import FrontendLayout from '../../Layout/FrontendLayout'
import { productList } from '../../Data'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// Import Swiper styles
import 'swiper/css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';



function Home() {
  return (
    <>
    <FrontendLayout>
          <div className="container">
            <div>
              <Swiper
        slidesPerView={1}
        spaceBetween={30}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}        
        className="mySwiper"
      >
        <SwiperSlide><img className="w-100" src="https://img.lazcdn.com/us/domino/cfda443f-5ae3-4a11-8c81-9e539f41e35f_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" /></SwiperSlide>
        <SwiperSlide><img className="w-100" src="https://img.lazcdn.com/us/domino/cfda443f-5ae3-4a11-8c81-9e539f41e35f_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" /></SwiperSlide>
        <SwiperSlide><img className="w-100" src="https://img.lazcdn.com/us/domino/cfda443f-5ae3-4a11-8c81-9e539f41e35f_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" /></SwiperSlide>
        <SwiperSlide><img className="w-100" src="https://img.lazcdn.com/us/domino/cfda443f-5ae3-4a11-8c81-9e539f41e35f_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" /></SwiperSlide>
        
      </Swiper>
              
            </div>

            <div className="row">
         {productList.map((a)=>(
           <div className="col-lg-3">
            <div className="shadow p-2">
                <img className="w-100" src={a.thumbnail} alt="" />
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

export default Home