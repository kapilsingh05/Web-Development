import React, { useState } from 'react'

const Ustate = () => {
  const [num, setNum] = useState(110)
  return (
    <div>
      <h1>{num}</h1>
      <button>click</button>
    </div>
  )
}

export default Ustate