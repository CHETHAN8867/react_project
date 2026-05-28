import React, { useState } from 'react'
import { X } from 'lucide-react';
const App = () => {
  const [title,setTitle]=useState('')
  const [details,setDetails]=useState('')
  const [task,setTask]=useState([])

  const submitHanbler=(e)=>{
    e.preventDefault();

    const copyTask=[...task]
    copyTask.push({title,details})
    setTask(copyTask)
    
    setTitle('')
    setDetails('')

  }

  const deleteTask=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

  






  return (
    <div className='flex h-screen  lg:flex  bg-black text-white p-10'>

        <form onSubmit={(e)=>{
          submitHanbler(e)
        }}
        className='flex flex-col lg:w-1/2 gap-4 p-10' >



        <input 
        type="text"
        placeholder='enter note title'
        className=' border-4 w-full px-5 py-2 rounded'  
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />




        <textarea name="" id=""
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        className='px-5 w-full h-10 py-2 rounded border-2'
        >

        </textarea>


        <button className='bg-white w-full lg:w-1/2  px-5 py-3 rounded text-black'>add notes</button>

      </form>

      <div>
          <div className='flex flex-wrap border-l-2 gap-3 lg:w-1/2 p-10'>
          <h1>Your notes</h1>
        <div className='flex gap-3 mt-5 h-screen overflow-auto'>
            {task.map(function(elem,idx){
               
              return  <div key={idx}className=' flex flex-col items-start justify-between relative h-50 w-60 p-5 bg-white text-black rounded-2xl '>
              <div>
                <h3 className='font-bold text-xl leading-1'>{elem.title}</h3>
                <p className='mt-4 font-medium text-gray-400'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteTask(idx)
              }} 
              className=''>delete note</button>
            </div>
              
            })}
        </div>
      </div>
      </div>

    </div>
  )
}

export default App
