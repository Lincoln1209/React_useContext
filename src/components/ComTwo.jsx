import React from 'react'
import ComOne from './ComOne'
import ComThree from './ComThree'

const ComTwo = ({title}) => {
  return (
    <div>
        <ComThree title = {title} />
    </div>
  )
}

export default ComTwo