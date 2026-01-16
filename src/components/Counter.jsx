import React from 'react'
import AddCounter from './AddCounter'
import MinusCounter from './MinusCounter'
import ResertCounter from './ResertCounter'

export default function Counter() {
  return (
    <div className='flex gap-[30px]'>
        <AddCounter />
       <MinusCounter/>
       <ResertCounter/>
    </div>
  )
}
