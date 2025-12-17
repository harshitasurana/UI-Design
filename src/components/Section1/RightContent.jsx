import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'
const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 overflow-x-auto  p-6 flex flex-nowrap gap-10'>
        {props.user.map(function(elem,idx){
            return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} intro={elem.intro} tag={elem.tag}/>
        })}
      
    </div>
  )
}

export default RightContent
