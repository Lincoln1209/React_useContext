import {React, createContext, useState } from 'react'

const ContextApi = createContext();

const AppContext = ({children}) => {
  
    const [name, setName] = useState("Hello Context API");

    return ( 
    <div>
        <ContextApi value = {{name, setName}}>
        {children}
        </ContextApi>
    </div>
  )
}

export default AppContext
export {ContextApi};