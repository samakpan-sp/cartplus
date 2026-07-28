import { useEffect, useState } from 'react'
import { ProductCard } from '../components/ProductCard'

export function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="spinner"></div>

  return (
    <>
    <title>catplus: shop</title>
        <div className="products-grid">
        {products.map((item) => (
            <ProductCard key={item.id} item={item} />
        ))}
        </div>
    </>
  )
}