import React, { useState } from 'react'

const AddItems = () => {

 const [num, setNum] = useState(0)


 const increase = () => {
   setNum  (num+1);
 }
 const decrase = () => {
 setNum  (num-1);
 }

  return (

    <div>
        <h1>{num}</h1>
        <button onClick={increase}>Increase</button> 
        <button onClick={decrase}>Descrease</button> 
        </div>
  )
}

export default AddItems