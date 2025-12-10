import React, { useState } from 'react'


const App = () => {

  const [tittle, setTittle] = useState('')

  const formHandling = (e) => {
    e.preventDefault()
    setTittle('')
  }
 
  return (
    <div>
      <form onSubmit={(e)=> {
        formHandling(e)
      }}>
        <input 
        type='text' 
        placeholder='Enter Tittle'
        value={tittle}
        onChange={(e)=>{
          setTittle(e.target.value);
          
        }}
        >
        </input>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App