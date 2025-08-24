import { useState } from "react";
import "./searchbar.css";

const SearchBar = ({ setFilterList, allProducts }) => {
  const [searchWord, setSearchWord] = useState(null);

  const handelChange = (input) => {
    setSearchWord(input.target.value);

    // If search is empty or null, don't filter
    if (!input.target.value) {
      return;
    }

    setFilterList(
      allProducts.filter((item) =>
        item.productName
          ?.toLowerCase()
          .includes(input.target.value?.toLowerCase())
      )
    );
  };

  return (
    <div className="search-container">
      <input type="text" placeholder="Search..." onChange={handelChange} />
      <ion-icon name="search-outline" className="search-icon"></ion-icon>
    </div>
  );
};

export default SearchBar;
