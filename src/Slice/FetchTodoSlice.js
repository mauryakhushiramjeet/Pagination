import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

 export const fetchTodo=createAsyncThunk("fetchTodo",async()=>{
    const response=await fetch("https://jsonplaceholder.typicode.com/todos")
    return response.json()
})
const FetchTodoSlice=createSlice({
    name:"todo",
    initialState:{
        data:null,
        isLoading:false,
        isError:false
    },
    extraReducers:(builder)=>{
     builder.addCase(fetchTodo.pending,(state,action)=>{
        state.isLoading=true
     })
        builder.addCase(fetchTodo.fulfilled, (state,action)=>{
            state.data=action.payload
            state.isLoading=false
        })
        builder.addCase(fetchTodo.rejected,(state,action)=>{
            console.log("acion in rejected todo :",action.payload)
            state.isError=true
        })
    }
    
})
export default FetchTodoSlice.reducer