import React from 'react'

const GalleryCard = (props) => {
    console.log(props);
    
  return (
    <div>
        <a href={props.elem.url}>
        <div  className='h-40 w-45 overflow-hidden rounded-xl'>
        <img src ={props.elem.download_url} className='h-full w-full object-cover' alt=''/>
      </div>
      <h3 className='text-white font-bold text-lg'>{props.elem.author}</h3>
        </a>
    </div>
  )
}

export default GalleryCard