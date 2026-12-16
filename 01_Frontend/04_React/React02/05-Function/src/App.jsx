import React, { useState } from 'react'
import Ustate from './components/useState/ustate';
const App = () => {

  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num + 1)
  }
  function decreaseNum() {
    setNum(num - 1)
  }
  
  return (
    <div>
      <section>
        <h1>Section 1</h1>
        <h1>{num}</h1>
        <button onClick={increaseNum}>Increase</button>
        <button onClick={decreaseNum}>Decrease</button>
      </section>
      <section>
      <h1>Section 2</h1>
        <button onClick={decreaseNum}>Decrease</button>
        <div>
          <Ustate />
        </div>
      </section>
    </div>
  )
}

export default App