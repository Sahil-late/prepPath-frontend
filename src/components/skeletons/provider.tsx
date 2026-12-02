import React from 'react'

const body = () => {
  return (
    <div className='h-70 w-100 skeletonBody'></div>
  )
}


const textBox = () => {
  return (
    <div className='h-20 w-100 textBox bg-[rgba(248,244,244,0.6)] animate-pulse flex justify-center items-center'>
        <div className="text w-4/5 h-2/5 bg-[linear-gradient(white,grey)]">
        </div>
    </div>
  )
}

export default textBox