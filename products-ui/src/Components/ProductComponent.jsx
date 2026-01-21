import React, { useEffect, useState } from 'react'
import { listProducts } from '../services/ProductService'
import { useNavigate } from 'react-router-dom'

const ProductComponent = () => {

    const [products, setProducts] = useState([])
    const navigator = useNavigate();

    useEffect(() => {
        listProducts().then((response) => {
            setProducts(response.data)
        }).catch((error) => {
            console.error(error)
        })
    }, [])

    function addNewProduct() {
        navigator('/add-product')
    }

  return (
    <div>
        <h1>List of Products</h1>
        <button onClick={addNewProduct}>Add Product</button>
        <table>
            <thead>
                <tr>
                    <th>Product Name</th>
                </tr>
            </thead>
            <tbody>
                {
                    products.map(product =>
                        <tr key={product.id}>
                            <td>{product.productName}</td>
                        </tr>)
                }
            </tbody>
        </table>
    </div>
  )
}

export default ProductComponent