import React from 'react'
import { MoveRight } from 'lucide-react';

const RightCard = (props) => {
  return (
    <div className='h-full shrink-0 overflow-hidden relative w-80 rounded-4xl bg-blue-500'>
      <img className="h-full w-full object-cover" src={props.img} alt="RightCardImage" />
      <div className="absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between">
        <h2 className="bg-white text-2xl font-bold rounded-full h-12 w-12 flex justify-center items-center">{props.id}</h2>
        <div>
          <p className='text-lg pb-8 leading-8 text-white font-medium'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut a beatae repellendus, praesentium quis hic?</p>
          <div className='flex justify-between'>
            <button className='bg-blue-600 text-white font-medium px-8 py-3 rounded-full'>{props.tag}</button>
            <button className='bg-blue-600 text-white font-medium px-5 py-3 rounded-full'><MoveRight /></button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default RightCard