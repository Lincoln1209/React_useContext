import {React, useContext } from 'react'
import {ContextApi} from '../context/AppContext'

const ComThree = () => {
  
  const {name, setName} = useContext(ContextApi);

  return (
    <div>
        <h1>{name}</h1>
    </div>
  )
}

export default ComThree