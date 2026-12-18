import { useState } from 'react'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <form className='flex justify-between items-start p-10'>
        <div className='flex w-1/2 gap-4 flex-col items-start'>
          <input 
            className='px-5 py-2 w-full border-2 rounded-xl font-medium'
            type='text' placeholder='Enter your notes heading' />
          <textarea 
            className='px-5 py-2 w-full h-32 border-2 rounded-xl font-medium'
            type='text' placeholder='Enter Details' />
          <button className='bg-white text-black w-full px-5 py-2 rounded-xl font-medium'>Add Notes</button>
        </div>
        <img className='h-52' src='https://gallery.yopriceville.com/downloadfullsize/send/14426'></img>
      </form>
    </div>
  )
}

export default App