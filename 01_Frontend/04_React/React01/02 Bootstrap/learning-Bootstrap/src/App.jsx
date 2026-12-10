import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>This is my test div.</h1>
      <button type='button' class='btn btn-primary'>Primary</button>
      <button type='button' class='btn btn-secondary'>secondary</button>
      <button type='button' class='btn btn-danger'>danger</button>
      <button type='button' class='btn btn-warning'>worning</button>
    </div>
  )
}

export default App
