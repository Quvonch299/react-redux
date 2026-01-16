import React from 'react'
import { useDispatch } from 'react-redux'
import { minusCounter } from '../reducers/counter'

export default function MinusCounter() {
  const dispatch = useDispatch()

  return (
    <div className="flex justify-center items-center">
      <button
        onClick={() => dispatch(minusCounter())}
        className="
          bg-red-500
          text-white
          text-3xl
          font-bold
          w-[80px]
          h-[80px]
          rounded-full
          shadow-lg
          hover:bg-red-600
          hover:scale-105
          active:scale-95
          transition-all
          duration-200
          select-none
        "
      >
        −
      </button>
    </div>
  )
}
