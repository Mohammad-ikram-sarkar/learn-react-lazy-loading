

import './App.css'

import { Suspense,useState ,lazy} from 'react'
// import Children from './Children'
const Children = lazy(() => import("./Children"))
function App() {
  const [load , setload] = useState(false) 


  return (
    <>
    
   
    {/* {
     load ?     <Children ></Children> : null
    } */}
        <button onClick={() => setload(true)}>loading</button>


    {
      load ? <Suspense fallback={<h1>loading .....</h1>
      }> <Children /> </Suspense> : null
    }


      
    </>
  )
}

export default App
