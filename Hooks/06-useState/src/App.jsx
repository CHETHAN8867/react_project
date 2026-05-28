import React, { useState } from 'react'

const App = () => {
  const [num,setNum]=useState(0)
  function incNum(){
    setNum(num+1)
    /*
    setNum(num+1)
    setNum(num+1)
    setNum(num+1)
    o/p: increments by only 1 times
    */

     /* batch update
    setNum(prevs=>(prevs+1))
    setNum(prevs=>(prevs+1))
    setNum(prevs=>(prevs+1))
    o/p:increment by 3 times
    */
   

  }
  function decNum(){
    setNum(num-1)
   

        


  }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={incNum}>increase</button>
      <button onClick={decNum}>decrease</button>
    </div>
  )
}

export default App
