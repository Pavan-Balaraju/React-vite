import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='flex item-center pb-20 pt-6 px-18 gap-6 h-[90vh]'>
        <LeftContent />
        <RightContent users = {props.users}/>
    </div>
  )
}

export default Page1Content