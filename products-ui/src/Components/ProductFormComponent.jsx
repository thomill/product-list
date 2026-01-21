import React, { useState } from 'react'
import { createProduct } from '../services/ProductService'
import { useNavigate } from 'react-router-dom'

const ProductFormComponent = () => {

  const [productName, setProductName] = useState('')

  const navigator = useNavigate();

  function saveProduct(e) {

    const product = {productName}
    console.log(product)
    createProduct(product)
    navigator('/')
  }

  return (
    <div>
      <h2>Add Product</h2>
      <form>
        <label>Product Name:
          <input
            type='text'
            placeholder='Enter product name'
            name='productName'
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            />
        </label>
      </form>
      <button onClick={saveProduct}>Submit</button>
    </div>
  )
}

export default ProductFormComponent