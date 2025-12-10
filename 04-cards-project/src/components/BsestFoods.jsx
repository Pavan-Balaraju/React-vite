import React from 'react'
import { Heart } from 'lucide-react'

const BsestFoods = (props) => {
    
    
  return (
    <div className='foodcard'>
        <div className='foodcardtop'>
            <img src={props.foodImage} alt="best-foods" />
        </div>
        <div className="foodcardcenter">
            <div className='fav'>
                <button>Best Seller<Heart size={16} strokeWidth={1.5} /></button>
                </div>
    <h3>{props.foodName} <span>{props.datepost}</span></h3>

        <p>{props.ingredients}</p>
        <div className='foodtags'>
            <h4>{props.tagone}</h4>
            <h4>{props.tag2}</h4>
        </div>
        </div>
        <div className='foodbottom'>
            <div className='price'>
                <h3>${props.priceUSD}</h3>
                <p>{props.loc}</p>
            </div>
            <button >Order Now</button>
        </div>

    </div>
  )
}

export default BsestFoods