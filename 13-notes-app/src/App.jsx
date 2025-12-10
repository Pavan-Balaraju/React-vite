import React, { useState } from 'react';


const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  

  const [task, setTask] = useState([])

  const submitHandling = (e) => {
    e.preventDefault()
    if(!title.trim() && !details.trim()){
      return <h1 className='text-black'>Fill the Details</h1> 
    } else {
    const copyTask = [...task];

    copyTask.push({title, details})

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }}

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandling(e)
      }} 
      className='flex lg:w-1/2 gap-4 items-start flex-col p-10'>
        <h1 className='text-4xl font-bold'></h1>
        <input 
        className='px-5 w-full py-2 font-medium border-2 outline-none rounded'
        type='text' 
        placeholder='Enter Notes Heading'
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        />  

         <textarea 
         type='text' 
         placeholder='Enter Details'
         value={details}
         onChange={(e)=>setDetails(e.target.value)}
         className='px-5 w-full h-32 py-2 font-medium border-2 outline-none rounded'
         />
         
        <button className='active:scale-95 px-5 w-full py-2 bg-white font-medium outline-none text-black rounded'>Add Notes</button>
        

        
      </form>
      <div className='lg:w-1/2 border-l-2 bg-gray-900 p-10'>
      <h1 className='text-4xl font-bold'>View Notes</h1>
      <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
      {
        task.map(function(elem, idx) {

            return <div key={idx} className='flex flex-col justify-between items-start relative h-52 w-42 bg-cover text-black rounded pt-9 pb-4 px-4 bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
            <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
            <p className='mt-3 leading-tight text-sm font-medium text-gray-500'>{elem.details}</p>
            
            <button onClick={deleteNote} className='w-full cursor-pointer active:scale-95 bg-red-600 px-5 py-1 text-xs rounded font-bold text-white'>Delete</button>
          </div>  
        })
      }

      </div>
      
      </div>
    </div>
  )
}

export default App