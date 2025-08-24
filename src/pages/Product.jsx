

import { Fragment, useEffect, useState } from "react"
import Banner from "../components/Banner/Banner"
import { Container } from "react-bootstrap"
import ShopList from "../components/ShopList"
import { useParams } from "react-router-dom"
import ProductDetails from "../components/ProductDetails/ProductDetails"
import ProductReviews from "../components/ProductReviews/ProductReviews"
import useWindowScrollToTop from "../hooks/useWindowScrollToTop"
import { fetchProductById, fetchProducts } from "../services/api"

const Product = () => {
  const { id } = useParams()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true)
        // Fetch the selected product by ID
        const product = await fetchProductById(id)
        setSelectedProduct(product)

        // Fetch all products to find related ones
        const allProducts = await fetchProducts()

        // Filter related products based on category
        const related = allProducts.filter((item) => item.category === product.category && item.id !== product.id)

        setRelatedProducts(related)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching product data:", err)
        setError("Failed to load product. Please try again later.")
        setLoading(false)
      }
    }

    if (id) {
      fetchProductData()
    }

    window.scrollTo(0, 0)
  }, [id])

  useWindowScrollToTop()

  if (loading) {
    return <div className="loading">Loading product details...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  if (!selectedProduct) {
    return <div className="not-found">Product not found!</div>
  }

  return (
    <Fragment>
      <Banner title={selectedProduct.productName} />
      <ProductDetails selectedProduct={selectedProduct} />
      <ProductReviews selectedProduct={selectedProduct} />
      <section className="related-products">
        <Container>
          <h3>You might also like</h3>
        </Container>
        <ShopList productItems={relatedProducts} />
      </section>
    </Fragment>
  )
}

export default Product;

