import { useState } from 'react'
import { X } from 'lucide-react';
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
  
  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx,1)
    setTask(copyTask);
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form onSubmit={(e) =>{submitHandler(e)}} 
        className='flex gap-4 lg:w-2/5 flex-col items-start p-10  bg-gray-900'>

          <h1 className='text-4xl font-bold'>Add Notes</h1>
          {/* HEADING INPUT  */}
          <input onChange={(e)=>{setTitle(e.target.value)}}
            value={title} className='px-5 py-2 w-full border-2 rounded-xl font-medium' type='text' placeholder='Enter your notes heading' />
          {/* CONTENT INPUT  */}
          <textarea onChange={(e)=>{setDetails(e.target.value)}}
            value={details} className='px-5 py-2 w-full h-32 border-2 rounded-xl font-medium' type='text' placeholder='Enter Details' />
          <button className='bg-white active:scale-95 text-black w-full px-5 py-2 rounded-xl font-medium'>Add Notes</button>
      </form>

      <div className='lg:w-3/5 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-full overflow-auto'>
            {task.map(function(elem, idx){
              return <div key={idx} className='flex justify-between flex-col items-start h-54 w-50 px-5 pt-6 pb-1 text-black bg-cover bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHOI0reQLJbYio3nDn-3Do7tojc55WBcflQZPNwCsBcg&s=10")]'>
                <div>
                  <h2 className='leading-tight text-xl font-bold'>{elem.title}</h2>
                  <p className='mt-2 leading-tight font-medium text-gray-600'>{elem.details}</p>
                </div>
                <button onClick={() => {deleteNote(idx)}}
                className='w-full cursor-pointer active:scale-95 bg-red-600 text-white rounded-[8px]'>Delete</button>
              </div>
            })}
        </div>

      </div>

    </div>
  )
}

export default App