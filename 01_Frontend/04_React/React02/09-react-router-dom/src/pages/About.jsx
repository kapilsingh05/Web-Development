import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  
  const navigate = useNavigate()

  const btnClicked = () => {
    navigate('/')
  }

  return (
    <div>
      <button onClick={btnClicked}
       className='font-medium bg-emerald-900 px-5 py-2 m-4 text-white'>Home Page</button>
      <h1>About</h1>
    </div>
  )
}

export default About