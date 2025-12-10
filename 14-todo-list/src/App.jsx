import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])
  const [error, setError] = useState("");

 const submitHandle = (e) => {
   e.preventDefault()

     if (!title || !details) {
    setError("All fields required");
  } else {
    const copyTask = [...task]

   copyTask.push({title, details})

   setTask(copyTask)

   setTitle('')
   setDetails('')
   setError('');
  }

   
 }

 const deleteTask = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)  

    setTask(copyTask)                                            
 }
  return (
    <div className='flex w-full items-start justify-between gap-4 p-5 bg-gray-950'>
      <form onSubmit={(e) =>{
        submitHandle(e)
      }} className='flex flex-col items-start lg:w-1/2 justify-between'>
      <h1 className='font-bold text-white text-4xl mb-4'>Add Todo List</h1>

      <input 
      className='px-5 py-2 w-full bg-white outline-0 mb-4' 
      type='text' 
      placeholder='Enter Titile' 
      value={title}
      onChange={(e)=>{
       setTitle(e.target.value)
      }}  
      />

      <textarea 
      className='h-32 px-5 bg-white py-2 w-full outline-0 mb-4' 
      type='text' 
      placeholder='Enter Text'
      value={details}
      onChange={(e)=>{
       setDetails(e.target.value)
      }}  
      />
          <h3 className='text-orange-700 font-bold text-2xl m-2'>{error}</h3>
      <button className='active:scale-95 w-full px-5 py-2 cursor-pointer text-black bg-white mb-4 rounded'>Submit</button>
      </form>
      <div className='h-screen lg:w-1/2 border-l-gray-200 bg-gray-700 p-4'>
      <h1 className='font-bold text-white text-4xl mb-4'>View Todo List</h1>
    {
      task.map(function(elem, idx){

        return   <div key={idx} className='flex flex-col justify-between h-52 w-40 p-4 pb-4 bg-white rounded'>
        <h3>{elem.title}</h3>
        <p>{elem.details}</p>
        <button onClick={deleteTask} className='w-full active:scale-95 bg-red-600 text-white py-2 rounded'>Delete</button>
      </div>
      })
    }
      </div>
    </div>
  )
}

export default App