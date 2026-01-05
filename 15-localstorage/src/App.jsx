import React from 'react'

const App = () => {

const fruits = {
  fname: 'apple',
  color: 'greem',
  price: 30

}
localStorage.setItem('apple', JSON.stringify(fruits))
const users = JSON.parse(localStorage.getItem('user'))
const fruit = JSON.parse(localStorage.getItem('apple'))
console.log(users, fruit);

localStorage.removeItem('apple')


  return (
    <div>App</div>
  )
}

export default App