import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

const bottlePromise=fetch('../public/Bottle.json').then(res=>res.json())

function App() {

  
  return (
    <>
      
      <h1>Vite + React</h1>
      <Suspense fallback={<h1>Loading bottle....</h1>}>
        <Bottles bottleResponse={bottlePromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
