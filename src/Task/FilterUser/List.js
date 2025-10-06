import React, { use, useMemo, useState } from 'react'

const List = () => {
    const [serach,setSearch]=useState("")
    const [clickCount,setClickCount]=useState(0)
    const users = [
  { id: 1, name: 'Khushi' },
  { id: 2, name: 'Ramjeet' },
  { id: 3, name: 'Suresh' },
  { id: 4, name: 'Kiran' },
];
const filterUserList=useMemo(()=>{
    console.log("it is render")
    return users.filter((item,i)=>(
        item.name.toLowerCase().includes(serach.toLowerCase())
        
    ))
   
},[serach])


  return (
    <div className=' mt-5'>
        <input type='text' value={serach} onChange={(e)=>setSearch(e.target.value)} className='px-5 border-2 rounded-md border-black py-1 text-sm'/>
        <button className='text-sm py-1 font-semibold px-3 rounded-e-md bg-slate-600'>Search</button>
<div className='flex gap-2 flex-col ml-10'>
        {filterUserList.map((item,index)=>(
 <div key={index}>{item.name}</div> 

                                      
        ))}
</div>
       
   </div>
  )
}

export default List