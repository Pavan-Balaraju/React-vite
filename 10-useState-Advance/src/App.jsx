
import React, { useState } from 'react'



const App = () => {

  const [num, setNum] = useState({user: 'Pavan', age: 34});
  const [addnum, setAddnum] = useState([10,20,30,40]);

  const [odd, setOdd] = useState(1);

  const btnGenOdd = () => {
    setOdd(prev => (prev+1))
    setOdd(prev => (prev+1))
  }

  const btnaddNum = () => {

   const addNewNum = [...addnum];

    addNewNum.push(88)
    addnum.pop()

    setAddnum(addNewNum)

    console.log(addnum)
    
  }



const btnClicked  = () => {

  const newNum = {...num};

  newNum.user = 'shanvik'
  newNum.age = 40
  setNum(newNum)
        
}
  return (
    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={btnClicked}>Chick here</button>

      <h1>{addnum}</h1>
      <button onClick={btnaddNum}>Add NUMBER</button>

      <h1>{odd}</h1>
      <button onClick={btnGenOdd}>Genarate Odd Numbers</button>
    </div>
  )
}

export default App