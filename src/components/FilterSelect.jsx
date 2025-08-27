import { useEffect, useState } from "react"
import { Form } from "react-bootstrap"

const FilterSelect = ({ setFilterList, allProducts }) => {
  const [selectedCategory, setSelectedCategory] = useState("all")

  useEffect(() => {
    if (allProducts && allProducts.length > 0) {
      if (selectedCategory === "all") {
        setFilterList(allProducts)
      } else {
        const filteredProducts = allProducts.filter((item) => item.category === selectedCategory)
        setFilterList(filteredProducts)
      }
    }
  }, [selectedCategory, allProducts, setFilterList])

  // Get unique categories from products
  const getCategories = () => {
    if (!allProducts || allProducts.length === 0) return []
    const categories = [...new Set(allProducts.map(item => item.category))]
    return categories
  }

  const handleFilter = (e) => {
    const filterValue = e.target.value
    setSelectedCategory(filterValue)
  }

  return (
    <div className="filter-widget">
      <Form.Select onChange={handleFilter} value={selectedCategory}>
        <option value="all">All Categories</option>
        {getCategories().map((category, index) => (
          <option key={index} value={category}>
            {category}
          </option>
        ))}
      </Form.Select>
    </div>
  )
}

export default FilterSelect