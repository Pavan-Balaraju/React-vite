import React, { useState } from 'react'
import axios from 'axios'


const App = () => {


// const getData  = async() => {
//   const response =await fetch('https://jsonplaceholder.typicode.com/todoshttps://jsonplaceholder.typicode.com/users')
//   const data = await response.json();

//   const newData = [...data]

// console.log(newData);


// }

// const getData = async() => {
 
//    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
//       console.log(response.data);
    
// }

const [data, setData] = useState([])

const getData = async() => {

 const response =  await axios.get('https://picsum.photos/v2/list')

 setData(response.data);

}

  return (
    <div>

    <button onClick={getData}>GetData</button>

  {
    data.map(function(elem, idx){
      return<>
      <div key={idx}>Hello {elem.author} {idx}</div>

      </>
    })
  }
    </div>
  )
}

export default App