import React from 'react'
import Section1 from './Section1/Section1'
import Section2 from './Section2/Section2'

const App = () => {

  const users = [
    {
      color: 'blue',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      tag: 'Satisfied'
    },
    {
      color: 'lightgreen',
      img: 'https://images.unsplash.com/photo-1698891667741-bdf54fa4b7cb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      tag: 'Underserved'
    },
    {
      color: 'orange',
      img: 'https://plus.unsplash.com/premium_photo-1705091982333-1cc85435a2df?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      tag: 'Underbanked'
    },
       {
        color: 'royalblue',
      img: 'https://plus.unsplash.com/premium_photo-1664474901953-b529e5062bb6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      tag: 'Undertaken'
    },

    {
      color: 'lightpink',
      img: 'https://plus.unsplash.com/premium_photo-1661699102371-242b687b266b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      tag: 'Avarage'
    }

  ]

  return (
    <div>
    <Section1 users = {users} />
    <Section2 />
    </div>
  )
}

export default App