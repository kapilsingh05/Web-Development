import React from 'react'
import './Forms.css'
const Forms = () => {

  const submitHandler = (e) => {
    e.preventDefault();
    console.log('Form Submited');
  }

  return ( 
    <section className="page1">
      <form onSubmit={ (e) => {
        submitHandler(e)
        }}>
        <input type='text' placeholder='Enter your name'/> <br/>
        <button>Submit</button>
      </form>
    </section>
  )
}

export default Forms