import { createSlice } from '@reduxjs/toolkit'


export const counterSlice = createSlice ({
    name:"count",
    initialState:{count: 0,},
    reducers:{
        plusCounter: (state,payload)=>{
            state.count +=1
        },
        minusCounter: (state,payload)=>{
            state.count -=1
        },
        resertCounter: (state,payload)=>{
            state.count = 0
        },
    }
})

export const { plusCounter,minusCounter,resertCounter} = counterSlice.actions
export default counterSlice.reducer