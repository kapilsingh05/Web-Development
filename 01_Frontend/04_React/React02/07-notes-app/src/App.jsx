import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({title, details})

    setTask(copyTask);
    console.log(copyTask);

    setTitle('')
    setDetails('')
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form onSubmit={(e) =>{submitHandler(e)}} 
        className='flex gap-4 lg:w-1/2 flex-col items-start p-10  bg-gray-800'>

          <h1 className='text-4xl font-bold'>Add Notes</h1>
          {/* HEADING INPUT  */}
          <input onChange={(e)=>{setTitle(e.target.value)}}
            className='px-5 py-2 w-full border-2 rounded-xl font-medium' type='text' placeholder='Enter your notes heading' />
          {/* CONTENT INPUT  */}
          <textarea onChange={(e)=>{setDetails(e.target.value)}}
            className='px-5 py-2 w-full h-32 border-2 rounded-xl font-medium' type='text' placeholder='Enter Details' />
          <button className='bg-white active:scale-95 text-black w-full px-5 py-2 rounded-xl font-medium'>Add Notes</button>
      </form>

      <div className='lg:w-1/2 bg-gray-700 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
          <div className='h-52 w-40 rounded-2xl bg-white text-black'>note 1</div>
          <div className='h-52 w-40 rounded-2xl bg-white text-black'>note 2</div>
          <div className='h-52 w-40 rounded-2xl bg-white text-black'>note 3</div>
          <div className='h-52 w-40 rounded-2xl bg-white text-black'>note 4</div>
          <div className='h-52 w-40 rounded-2xl bg-white text-black'>note 5</div>
          <div className='h-52 w-40 rounded-2xl bg-white text-black'>note 6</div>
        </div>

      </div>

    </div>
  )
}

export default App