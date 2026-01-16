import React from 'react'
import { useDispatch } from 'react-redux'
import { plusCounter } from '../reducers/counter'

export default function AddCounter() {
  const dispatch = useDispatch()

  return (
    <div className="flex justify-center items-center">
      <button
        onClick={() => dispatch(plusCounter())}
        className="
          bg-blue-600
          text-white
          text-3xl
          font-bold
          w-[80px]
          h-[80px]
          rounded-full
          shadow-lg
          hover:bg-blue-700
          hover:scale-105
          active:scale-95
          transition-all
          duration-200
          select-none
        "
      >
        +
      </button>
    </div>
  )
}
