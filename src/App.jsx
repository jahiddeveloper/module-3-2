import { Suspense } from 'react'
import './App.css'
import Bottols from './Components/Bottols/Bottols'

  const bottolsPromise = fetch(`./bottole.json`)
    .then(res => res.json())

function App() {

  return (
    <>
      <h1>Buy Awesome Water Bottole</h1>

      <Suspense fallback = {<h3>Bottols are loading...</h3>}>
        <Bottols bottolsPromise = {bottolsPromise}></Bottols>
      </Suspense>
    </>
  )
}

export default App
