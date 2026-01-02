import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Children from './Children'

function App() {
  const [count, setCount] = useState(0)
  const hendelcount = () => {
    setCount(count+1)

  }

  return (
    <>
    
    <button onClick={hendelcount}>increment</button>
    <div>{count}</div>
    <Children buttonName="click me"></Children>
      
    </>
  )
}

export default App
