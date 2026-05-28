import React from 'react'

const Cards = (props) => {
  return (
    
      <div className="card">
        <div>
          <div className="top">
            <img src={props.logo} alt="" />
          <button>save</button>
        </div>
        <div className="center">
          <h3>{props.company}</h3> <span>{props.date}</span>
          <h2>{props.jod}</h2>
          <div className='tag'><h4>{props.t1}</h4>
          <h4>{props.t2}</h4>
          </div>
          

        </div>
        </div>
        <div className="bottom">
          
            <div className='bot'>
              <h4>{props.pay}</h4>
              <p>{props.loc}</p>
              </div>
              
            <button>Apply Now</button>
 
             

          
        </div>

      </div>
      
    
  )
}

export default Cards
