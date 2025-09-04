import React from 'react'
import tail1 from '../assets/images/tail1.png';
import tail2 from '../assets/images/tail2.png';
import bannerImage from '../assets/images/bannerImages.jpeg'
function ShowBanner() {
  return (
    <div>
        <div className="max-w-5xl h-[300px]  mx-auto  bg-white rounded-xl shadow p-10 ">
      {/* Heading */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Experience Flying with our Airline Partners
      </h1>

      {/* Images in Flex */}
      <div className="flex gap-10 items-center justify-center">
        <div className="flex-shrink-0">
          <img
            src={tail1}
            alt="Airline Partner 1"
            className="h-40 object-contain hover:scale-105 transition"
          />
        </div>
        <div className="flex-shrink-0">
          <img
            src={tail2}
            alt="Airline Partner 2"
            className="h-40 object-contain hover:scale-105 transition"
          />
        </div>
      </div>
    </div>
    <div className='m-10 flex max-w-5xl  mx-auto'>
        <img src={bannerImage} alt="" className="h-20 object-contain rounded-2xl"/>
    </div>
    </div>
  )
}

export default ShowBanner
