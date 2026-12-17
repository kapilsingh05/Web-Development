import React, { useState } from 'react'

const Ustate = () => {
  const [num, setNum] = useState({user: "Kapil", age: 20})

  const btnClicked = () => {
    const newNum = {...num};
    newNum.user = "Paras"
    newNum.age = 25
    setNum(newNum)
  }

  return (
    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default Ustate