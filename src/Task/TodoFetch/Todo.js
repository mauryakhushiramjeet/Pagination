import React, { useEffect } from 'react'
import { fetchTodo } from '../../Slice/FetchTodoSlice'
import { useDispatch, useSelector } from 'react-redux'
import axios from "axios"

const Todo = () => {
  const dispatch=useDispatch()
  const todoData=useSelector((state)=>state.todo)
  // console.log(todoData)
// axios.interceptors.request.use((request)=>{
//   console.log(request)
// })
useEffect(()=>{
dispatch(fetchTodo())
},[])
useEffect(()=>{
  console.log(todoData)
},[todoData])
document.cookie="firstname=khushi marya"
  return (
    <div>
      <button className='px-3 bg-yellow-800 text-white'>Fetch Todo</button>
    </div>
  )
}

export default Todo