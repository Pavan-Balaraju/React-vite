import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  // const [num, setNum] = useState(0)
  // const [num1, setNum1] = useState(10)


  // useEffect(function() {
  //   console.log('useEffect is running');
    
  // }, [num])

  const [a, setA] = useState(0)

  const [b, setB] = useState(5)

  function aChang () {
    console.log('a is changeing');
    
  }

  function bChange  () {
    console.log('b is changeing');
    
  }

  useEffect(function(){
    bChange ();

    //console.log('use effect is running');
    
  },[b])

    useEffect(function(){
    aChang ();

    //console.log('use effect is running');
    
  },[a])

  return (
    <div>
      <h1>a is {a}</h1>
      <h1>a is {b}</h1>


      <button onClick={()=>{
    
        
        setA(a+1)

      }}>Button A</button>
      <button onClick={()=>{
        
        
        setB(b+5)
      }}>Button B</button>

      {/* <h1>num is {num}</h1>
      <h1>num1 is {num1}</h1>
      <button 
      onMouseEnter={() =>{
        setNum(num+1)
        
      }} 
      onMouseLeave={() => {
        setNum1(num1+5)
      }}
      className='textstyle'>Click</button> */}


    </div>


  )
}

export default App