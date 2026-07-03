import React, { useState } from 'react'

function Score() {
    //let sc = 0;
    const [score, setScore] = useState(0);
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-pink-500'>
        <div className='bg-white p-10 rounded-2x1 shadow-lg shadow-green-500 text-center w-[200px]'>

            <h2 className='text-2x1 font-bold text-gray-700 mb-2'>
                Cricket score
            </h2>

            <p className='text-gray-500 mb-6'>
                State Example Using <span className='font-bold'> = useState()</span>

            </p>
            <h1 className='text-7x1 font-extrabold text-blue-600 mb-8'>{score}</h1>
             <button className='bg-blue-600 px-8 py-3 text-white text-lg font-semibold rounded-x1 
             hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-[0_0_10px_rgba(0,0,0,1)]'
             onClick={()=>{
                setScore(score + 1);
             }}>Increment</button>
            
             <button className='bg-yellow-600 px-8 py-3 text-white text-lg font-semibold rounded-x1 
             hover:bg-green-700 active:scale-95 transition-all duration-200 shadow-[0_0_10px_rgba(0,0,0,1)] m-2'
             onClick={()=>{
                setScore(score > 0? score -1 : 0);
             }}>Decrement</button>

             <button className='bg-red-600 px-8 py-3 text-white text-lg font-semibold rounded-x1 
             hover:bg-green-700 active:scale-95 transition-all duration-200 shadow-[0_0_10px_rgba(0,0,0,1)] 
            m-2' onClick={()=>{
                setScore(0);
             }}>Reset</button>



        </div>
    </div>
  )
}

export default Score