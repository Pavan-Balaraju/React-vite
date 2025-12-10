import React from 'react'

const RightCardContent = (props) => {
 
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
 <h2 className='bg-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-semibold'>
    {props.id+1}
 </h2>
 <div>
    <p className='text-lg text-shadow-2xs text-white leading-normal text-blue mb-10 mt-40 p-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore laudantium dolorum eius, nobis placeat error.</p>
 </div>
 <div className='flex justify-between'>
    <button style={{backgroundColor:props.color}} className='bg-blue-600 text-white rounded-full font-medium px-8  py-2'>{props.tag}</button>
    <button style={{backgroundColor:props.color}} className='bg-blue-600 text-white rounded-full font-medium px-3  py-2'><i className="ri-arrow-right-line"></i></button>
 </div>
        </div>
  )
}

export default RightCardContent