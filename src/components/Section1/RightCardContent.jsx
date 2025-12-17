import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'> 
        <h2 className='bg-white rounded-full h-12 w-12 flex justify-center items-center'>{props.id}</h2>
        <div>
            <p className='text-lg leading-relaxed text-white mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, repellat aliquam! Asperiores neque numquam magnam eum quae, voluptates ab repellendus.</p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' text-white font-semibold px-7 py-3 rounded-full cursor-text'>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className=' text-white font-semibold px-7 py-3 rounded-full cursor-pointer'><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>
      </div>
  )
}

export default RightCardContent
