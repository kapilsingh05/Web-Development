import React, { useState } from 'react'

const Ustate = () => {
  const [num, setNum] = useState({user: "Kapil", age: 20})

  const [number, setNumber] = useState([10, 20, 30])

  const btnClicked = () => {
    const newNum = {...num};
    newNum.user = "Paras"
    newNum.age = 25
    setNum(newNum)
  }

  const bClick = () => {
    const newNumber = [...number]
    newNumber.push(99)
    setNumber(newNumber)
  }

  return (
    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={btnClicked}>click1</button>
      <h1>{number}</h1>
      <button onClick={bClick}>click2</button>
    </div>
  )
}

export default Ustate