import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 >Jai Shree RAM  {count}</h1>
      <button onClick={()=>{setCount(count+1)}}>+1</button>
      <br/>
      <button onClick={()=>{setCount(count-1)}}>-1</button>
    </>
  )
}

export default App
