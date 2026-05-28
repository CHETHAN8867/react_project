import React, { useState } from 'react'
const App1 = () => {
    const [num,setNum]=useState({user:'xyz',age:19})
    const btnclick=()=>{

        // const newNum={...num}
        // newNum.user='abc'
        // setNum(newNum)

        setNum(prevs=>({...prevs,age:22,user:'abc'}))

        
    }

  return (
    <div>
        <h1>hi, i am {num.user} and {num.age}</h1>
      <button onClick={btnclick}>click</button>
    </div>
  )
}

export default App1
