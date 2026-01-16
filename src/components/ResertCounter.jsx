import React from 'react'
import { useDispatch } from 'react-redux'
import { resertCounter } from '../reducers/counter'

export default function ResertCounter() {
  const dispatch = useDispatch()

  return (
    <div className="flex justify-center items-center">
      <button
        onClick={() => dispatch(resertCounter())}
        className="
          bg-yellow-400 
          text-white 
          font-semibold
          w-[80px] 
          h-[80px] 
          rounded-full
          shadow-lg
          hover:bg-yellow-500
          hover:scale-105
          active:scale-95
          transition-all
          duration-200
        "
      >
        Reset
      </button>
    </div>
  )
}
