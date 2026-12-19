import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [userData, setUserData] = useState([])

  const getData = async() => {
    const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=20')
    setUserData(response.data);
    console.log(response.data);
  }

  let printUserData = 'No user Available'

  if(userData.length > 0){
    printUserData = userData.map(function(elem, idx){

      return <div>
        <div className='h-40 w-44 overflow-hidden rounded-xl'>
          <img className='h-full w-full object-cover' src={elem.download_url} alt=""/>
        </div>
        <h2>{elem.author}</h2>
      </div>
    })
  }


  return (
    <div className='bg-black h-screen text-white'>
      <h1 className='bg-red text-red-600'>This is sample healding</h1>
      <button onClick={getData}
       className='bg-green-600 text-white px-5 py-2 rounded mb-3 active:scale-95'>Get Data</button>
      <div>

      </div>
    </div>
  )
}

export default App