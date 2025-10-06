import React, { useReducer } from 'react'

const Count = () => {
    const reducer=(state,action)=>{
if(action.type=="Increament")  {
    return state+1
}else{
     return state-1
}
  }
    const [count,dispatch]=useReducer(reducer,0)
  return (
    <div className='flex justify-center items-center mt-10 flex-col gap-5'><p>{count}</p>
    <button onClick={()=>dispatch({type:"Increament"})} className='px-4 bg-green-600 text-white font-semibold rounded-xl'>Icreament</button>
        <button onClick={()=>dispatch({type:"Decreament"})} className='px-4 bg-red-600 text-white font-semibold rounded-xl'>Decreament</button>

    </div>
  )
}

export default Count