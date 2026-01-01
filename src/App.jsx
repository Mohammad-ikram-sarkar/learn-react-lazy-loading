import { useMemo, useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [value , setvalue  ] = useState(5)

function expensive(num) {
    console.log('inside call')
    for(let i=0 ; i<=1000000000; i++ ) {}
    return num*4;



  }
  let double = useMemo(() => expensive(value),[value]) 

  return (
    <>
      <button onClick={() => setCount(count+1)}>
        increment
      </button>
      <div>
        count: {count}
      </div>
   

 
    </>
  )
}

export default App
