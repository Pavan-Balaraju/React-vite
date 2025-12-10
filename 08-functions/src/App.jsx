import React from 'react'

const App = () => {

  const btnClicked = () => {
      console.log('arrow fun button is clicked');
      
  }

  function btnClick () {

    console.log('Normal function clicked')
  }

  function onMouseEnter () {
    console.log('Mouse Entered')
  }

  function inputChanging (val) {
    console.log(val)
  }

  const startScrolling = (e) => {
    
    if(e>0) {
      console.log('Scrolling is down')
    }else {
      console.log('scrolling Up')
    }

  }

  return (
    <div>
      <button onClick={btnClicked}>click Here</button>
      <button onClick={() => {
        console.log('Inline Arrow function clicked')  
      }}>Explore here</button>
      <input onChange={function(e){
        inputChanging(e.target.value)
      }} 
      
      type = "text" placeholder='Enter Name'></input>

 <div className='box' onMouseMove={(elem)=>{
  console.log(elem.clientY, elem.clientX)
 }}>

 </div>

<div onWheel={(e)=>{
  startScrolling(e.deltaY)
}}>
  <div className='page1'><h1>Page1</h1></div>
  <div className='page2'><h1>Page2</h1></div>
  <div className='page3'><h1>Page3</h1></div>
</div>
    </div>
  )
}

export default App