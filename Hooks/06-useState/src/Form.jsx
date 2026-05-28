import React ,{ useState }from 'react'

const Form = () => {
    const [title,setTitle]=useState('')
    const SubmitHandler=(e)=>{
        console.log("form submited by ",title)
    }
  return (
    <div>
      <fieldset >
        <form onSubmit={(e)=>{
            e.preventDefault()
            SubmitHandler(e)
        } }>
            <input 
            type="text" 
            placeholder='Enter ur name'
            value={title}
            onChange={(e)=>{
                setTitle(e.target.value)
            }}
            
             />
            <button >submit</button>
        
      </form>
      </fieldset>
    </div>
  )
}

export default Form
