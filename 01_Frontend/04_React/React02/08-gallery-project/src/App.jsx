import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import Card from './components/Card'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState([])

  const getData = async() => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data);
  }

  useEffect(function(){
    getData()
  }, [index])
  

  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>loading...</h3>

  if(userData.length > 0){
    printUserData = userData.map(function(elem, idx){

      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }


  return (
    <div className='bg-black h-screen overflow-auto p-12 text-white'>
      <div className='flex flex-wrap gap-10 h-[82%] p-2'>
        {printUserData}
      </div>

      <div className='flex justify-center gap-8 items-center p-4'>
        <button onClick={() => {
          if(index>1){
            setIndex(index-1)
            setUserData([])
          }
        }}
         className='bg-amber-400 text-sm cursor-pointer active:scale-90 text-black rounded px-4 py-2 font-semibold'>Prev</button> 

        <h4>Page {index}</h4>           
        
        <button onClick={() => {
          setIndex(index+1)
          setUserData([])
        }}
         className='bg-amber-400 text-sm cursor-pointer active:scale-90 text-black rounded px-4 py-2 font-semibold'>Next</button>          
      </div>
    </div>
  )
}

export default App