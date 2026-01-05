import React, { useEffect, useState } from 'react'
import axios from 'axios'
import GalleryCard from './components/GalleryCard';

const App = () => {

  const [userdata, setUserData] = useState([]);
  const [index, setIndex] = useState(0)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    setUserData(response.data);
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = <div className='flex justify-center items-center font-bold absolute top-1/2 left-1/2 translate-x-1/2 -translate-y-1/2'>
    <h1>loading.....</h1>
  </div>

  if(userdata.length > 0) {
  printUserData = userdata.map(function(elem, idx){
      return <div key={idx}>
     
      <GalleryCard elem = {elem} />
      </div>

      

})
  }

  return (
    
    <div className='bg-black h-screen p-4 text-white'>
      {/* <h1 className='bg-white text-green-600 text-5xl'>{index}</h1> */}
      {/* <button 
      onClick={getData}
      className='bg-green-400 active:scale-95 px-5 py-2 mb-4 text-white rounded font-bold'>Get Data</button> */}

      <div className='h-[85%] flex flex-wrap gap-4 pb-5'>
        {printUserData}
      </div>
      <div className='flex justify-center gap-6 items-center'>
        <button onClick={() => {
        if(index>1) {
            setIndex(index-1)
            setUserData([]);
          }
          
        }} className='bg-amber-400 text-sm rounded cursor-pointer active:scale-95 text-black px-5 py-2 font-semibold'>Prev</button>
        <h1>page{index}</h1>
        <button onClick={() => {
         setIndex(index+1)
         setUserData([]);
          
        }} className='bg-amber-400 text-sm rounded cursor-pointer active:scale-95 text-black px-5 py-2 font-semibold'>Next</button>
      </div>
    </div>
  )
}

export default App