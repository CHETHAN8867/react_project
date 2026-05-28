import React from 'react'

const LocalStorage = () => {

  localStorage.setItem('age','18')
  
  const user={
    user:"xyz",
    age:19,
    city:"sdgs"

  }

  localStorage.setItem('user',JSON.stringify(user))

  const user1=JSON.parse(localStorage.getItem('user'))
  console.log(user1)

  return (
    <div>
      <h1>App</h1>
    </div>
  )
}

export default LocalStorage
