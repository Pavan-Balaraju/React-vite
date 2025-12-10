import React from 'react'
import { Bookmark } from 'lucide-react'

const Cards = (props) => {



  return (
   
        <div className='card'>
         <div>
            <div className='top'>
             <img src={props.logo} alt="profile-pic" />
             <button>save<Bookmark  size={12}/></button>
             </div>

            <div className='center'>
                <h3>{props.company} <span>{props.datepost}</span></h3>
                <h2>{props.post}</h2>
            <div className='tags'>
                <h4>{props.tagone}</h4>
                <h4>{props.tag2}</h4>
            </div>
        </div>
      </div>
      
      <div className="bottom">
      <div>
        <h4>${props.payout}/hr</h4>
        <p>{props.loc}</p>
      </div>
        <button>Apply Now</button>
      </div>
    </div>
    
  )
}

export default Cards