import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Fullcontent = () => {
  return (
    <div className= 'items-center gap-1 bg-blue-400 h-[90vh] w-full flex justify-between px-10 py-8' >
            <Leftcontent/>
            <Rightcontent/>
        
        
      
    </div>
  )
}

export default Fullcontent
