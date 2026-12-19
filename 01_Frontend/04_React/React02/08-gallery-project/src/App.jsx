import React from 'react'
import axios from 'axios'

const App = () => {

  const getData = () => {
    axios.post('https://picsum.photos/v2/list?page=2&limit=100', {username: 'kapil', password: 'kapil0510'})
  }

  return (
    <div className='bg-black h-screen text-white'>
      <h1 className='bg-red text-red-600'>This is sample healding</h1>
      <button onClick={getData}
       className='bg-green-600 text-white px-5 py-2 rounded mb-3 active:scale-95'>Get Data</button>
    </div>
  )
}

export default App