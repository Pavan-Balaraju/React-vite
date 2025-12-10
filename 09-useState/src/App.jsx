import React from 'react'
import { useState } from 'react';
import {Minus, Plus} from 'lucide-react'
import AddItems from './components/AddItems';

const App = () => {

  let a = 10;

  function changeA () {
    console.log(a);
     a = 30;
     console.log(a);
     
  }

  const [num, setNum] = useState(0)
  const [username, SetUsername] = useState('Pavan')
  const [users, setUsers] = useState([10,20,30])

   function changeNum () {

   setNum (30*2)
   SetUsername('Shanvik')
   setUsers([40,50,60,70,80])

    
  }

  const [incdec, setIncdec] = useState(0)

  function changeInc () {

    setIncdec (incdec+1)
  }

  function chageDec () {
    setIncdec (incdec-1)
  }

  function jumpBy5 () {
    setIncdec (incdec+5)
  }

  function addItems() {
    setNum (num+1)
  }

   function removeItems() {
    setNum (num-1)
  }

 
  return (
    <div>
      <AddItems />
      <h1>A value is {a}</h1>
    
      <button onClick={changeA}>Click Here</button>
      <br></br>

       <h1>A value is {num}</h1>
         <h1>A value is {username}</h1>
         <h1>array user value is {users}</h1>
        
      <button onClick={changeNum}>Click Here</button>

      
      <div className='incdec'>
        <h1>{incdec}</h1>
        <button onClick={changeInc}>Increase</button>
        <button onClick={chageDec}>Descrease</button>
        <button onClick={jumpBy5}>Jump by 5</button>
      </div>

      <div className='additems'>
        <button onClick={removeItems}>
          <Minus />
        </button>
        <h4>{num}</h4>
        <button onClick={addItems}>
          <Plus />
        </button>
      </div>
    </div>
  )
}

export default App