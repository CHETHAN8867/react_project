import React from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
  return (
    <div >
      <div className='flex gap-4 mt-3 '>
      <Link to={'/product/men'}>Men</Link>
      <Link to={'/product/women'}>Women</Link>

      </div>
        <h2>product page</h2>
      
    </div>
  )
}

export default Product
