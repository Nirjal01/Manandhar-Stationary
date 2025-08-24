import React, { Fragment, useState, useEffect, useMemo } from "react";
import Section from "../components/Section";
import SliderHome from "../components/Slider";
import useWindowScrollToTop from "../hooks/useWindowScrollToTop";
import { fetchProducts, fetchSliderData } from "../services/api";

// ===================================================================================
// 1. UPDATED CSS FOR BETTER SPACING
// ===================================================================================
/*
.category-filter-section {
  padding: 40px 20px;
  background-color: #f6f9fc;
  text-align: center;
}

.category-filter-title {
  margin-bottom: 25px;
  font-size: 2rem;
  font-weight: 600;
  color: #333;
}

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.filter-btn {
  padding: 12px 28px;
  font-size: 1rem;
  font-weight: 500;
  color: #333;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  text-transform: capitalize;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.filter-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  border-color: #ccc;
}

.filter-btn.active {
  background-color: #0f3460;
  color: #ffffff;
  border-color: #0f3460;
  box-shadow: 0 4px 12px rgba(15, 52, 96, 0.25);
  transform: translateY(-3px);
}
*/

// ===================================================================================
// 2. DEDICATED HOOK FOR DATA FETCHING (within the same file)
// ===================================================================================
const useHomeData = () => {
  const [data, setData] = useState({
    products: [],
    sliderData: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsData, sliderDataResult] = await Promise.all([
          fetchProducts(),
          fetchSliderData(),
        ]);
        setData({ products: productsData, sliderData: sliderDataResult });
      } catch (err) {
        setError("Failed to fetch data. Please try again later.");
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { data, loading, error };
};

// ===================================================================================
// 3. DEDICATED COMPONENT FOR CATEGORY FILTER (within the same file)
// ===================================================================================
const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <section className="category-filter-section">
      <h2 className="category-filter-title">Explore Our Collection</h2>
      <div className="filter-buttons">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
};

// ===================================================================================
// 4. MAIN HOME COMPONENT
// ===================================================================================
const Home = () => {
  const { data, loading, error } = useHomeData();
  const { products, sliderData } = data;
  const [selectedCategory, setSelectedCategory] = useState("All");

  useWindowScrollToTop();

  const categories = useMemo(() => {
    if (!products) return [];
    return ["All", ...new Set(products.map((item) => item.category))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (selectedCategory === "All") return products;
    return products.filter((item) => item.category === selectedCategory);
  }, [products, selectedCategory]);

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <Fragment>
      <SliderHome sliderData={sliderData} />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <Section
        title="Our Products"
        bgColor="white"
        productItems={filteredProducts}
      />
    </Fragment>
  );
};

export default Home;