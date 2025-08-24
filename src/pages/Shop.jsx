
import { Col, Container, Row } from "react-bootstrap"
import FilterSelect from "../components/FilterSelect"
import SearchBar from "../components/SeachBar/SearchBar"
import { Fragment, useState, useEffect } from "react"
import ShopList from "../components/ShopList"
import Banner from "../components/Banner/Banner"
import useWindowScrollToTop from "../hooks/useWindowScrollToTop"
import { fetchProducts } from "../services/api"

const Shop = () => {
  const [allProducts, setAllProducts] = useState([])
  const [filterList, setFilterList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true)
        const products = await fetchProducts()
        setAllProducts(products)

        // Initialize with a default filter if needed
        // or use all products if no default filter is required
        const initialFiltered = products.filter((item) => item.category === "sofa")
        setFilterList(initialFiltered.length > 0 ? initialFiltered : products)

        setLoading(false)
      } catch (err) {
        console.error("Error fetching products:", err)
        setError("Failed to load products. Please try again later.")
        setLoading(false)
      }
    }

    fetchProductData()
  }, [])

  // Update FilterSelect and SearchBar to work with the new data source
  // You might need to pass allProducts to these components

  useWindowScrollToTop()

  if (loading) {
    return <div className="loading">Loading products...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <Fragment>
      <Banner title="product" />
      <section className="filter-bar">
        <Container className="filter-bar-contianer">
          <Row className="justify-content-center">
            <Col md={4}>
              <FilterSelect setFilterList={setFilterList} allProducts={allProducts} />
            </Col>
            <Col md={8}>
              <SearchBar setFilterList={setFilterList} allProducts={allProducts} />
            </Col>
          </Row>
        </Container>
        <Container>
          <ShopList productItems={filterList} />
        </Container>
      </section>
    </Fragment>
  )
}

export default Shop;

