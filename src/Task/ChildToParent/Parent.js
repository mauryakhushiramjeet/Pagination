import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {
    const [childText,setChildText]=useState("")
    console.log(childText)
  return (
    <div>{childText?childText:"no data here"}
    <Child setChildText={setChildText}/>
    </div>
  )
}

export default Parent