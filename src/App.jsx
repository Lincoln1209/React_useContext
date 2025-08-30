import { useState } from 'react'
import './App.css'
import ComOne from './components/ComOne'

function App({title}) {

const [name, setName] = useState('Hello World');

  return (
    <>
      <ComOne title = {name} />
    </>
  )
}

export default App
