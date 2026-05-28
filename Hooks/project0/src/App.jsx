import React, { useState, useEffect } from 'react';
import axios from 'axios';
const App = () => {

  const [userdata,setUserData]=useState([])
const [index,setIndex]=useState(0)

  const fetchData=async ()=>{
    const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)

    setUserData(response.data)
  }
  useEffect(()=>{
    fetchData()
  },[index])



  let printResponse=<h1 className=' absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h1>

  if(userdata.length >0){
    printResponse=userdata.map(function(elem,idx){

      return <div>
        <img className='h-20 rounded object-cover w-full ' src={elem.download_url} alt="" />
        <h1>{elem.author}</h1>
      </div>
       })
    }
  
  
  return (
    <div className='p-4  bg-black overflow-auto h-screen w-full text-white gap-4   '>
      
      <div className='flex gap-3 flex-wrap mt-2'>
        {printResponse}
      </div>
                              

      <div className='flex justify-center gap-4 mt-4 active:scale-95'>
        <button 
        className='bg-amber-400 p-4 rounded '
        onClick={()=>{
          if(index>1){
            setIndex(index-1)
            setUserData([])
          }
        }
        }
        >prev</button>
        <button 
        className='bg-amber-400 p-4 rounded active:scale-90'
        onClick={()=>{
            setUserData([])
            setIndex(index+1)
          
        }
        }
        > next</button>
      </div>
    </div>
  )
}

export default App

