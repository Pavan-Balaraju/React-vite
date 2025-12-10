import React from 'react'

const Card = (props) => {

  return (
    <div className='card'>
            <img src={props.img} alt='profile-pic' />
            <h1>{props.user}, {props.age}</h1>
            <p>Software Engineer, Frontend Developer, UI/UX</p>
            <button>View Profile</button>
          </div>
  )
}

export default Card