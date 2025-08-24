

import { useEffect, useState } from "react"
import { Form } from "react-bootstrap"

const FilterSelect = ({ setFilterList, allProducts }) => {
  const [selectedCategory, setSelectedCategory] = useState("sofa")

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

  const handleFilter = (e) => {
    const filterValue = e.target.value
    setSelectedCategory(filterValue)
  }

  return (
    <div className="filter-widget">
      <Form.Select onChange={handleFilter}>
        <option value="all">Filter By Category</option>
        <option value="sofa">Organizing Tools</option>
        <option value="willness">Desk Accessories</option>
        <option value="personal">Writing</option>
        <option value="family">Paper Products</option>
        {/* Add more categories based on your data */}
      </Form.Select>
    </div>
  )
}

export default FilterSelect;

