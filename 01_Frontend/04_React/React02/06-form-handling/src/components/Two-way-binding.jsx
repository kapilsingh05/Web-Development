import React, {useState} from 'react'
import './Two-way-binding.css'

const TwoWayBinding = () => {

  const [title, setTitle] = useState('')
  
  const submitHandler = (e) => {
    e.preventDefault();
    console.log('Form Submited by ', title);

    setTitle('')
  }

  return ( 
    <section className="page">
      <form onSubmit={ (e) => {
        submitHandler(e)
        }}>
        <input 
        type='text'
        placeholder='Enter your age'
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
        }}
        /> <br/>
        <button>Submit</button>
      </form>
    </section>
  )
}

export default TwoWayBinding