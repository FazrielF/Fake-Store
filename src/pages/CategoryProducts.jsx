import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CardList from "../components/CardList";
import { Spinner } from "flowbite-react";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";

export default function CategoryProducts() {
  // mengambil path dinamis, nama path di simpan di {}
  const { categoryId } = useParams();
  const [category, setCategory] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const onPageChange = (page) => {
    setCurrentPage(page);
    getCategoryProducts("https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=4" + "&offset=" + currentPage);
  };

  function updateSearchValue(value) {
    // simpan value dari props updateSearchValue dari FilterComp.jsx ke state
    setSearch(value);
    getCategoryProducts("https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&title=" + search);
  }

  function sortProducts(type) {
    const newProducts = [...products];
    if (type == "harga termurah") {
      newProducts.sort((a,b) => a.price - b.price);
    } else if (type == "harga termahal") {
      newProducts.sort((a,b) => b.price - a.price);
    } else if (type == "alfabet a-z") {
      newProducts.sort((a,b) => a.title.localeCompare(b.title));
    } else if (type == "alfabet z-a") {
      newProducts.sort((a,b) => b.title.localeCompare(a.title));
    }

    setProducts(newProducts);
  }

  async function getCategory() {
    const url = "https://api.escuelajs.co/api/v1/categories/" + categoryId;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setCategory(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  async function getCategoryProducts(url = "https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=4" + "&offset=" + currentPage) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setProducts(result);
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getCategory();
    getCategoryProducts();
  }, []);

  if (loading == true) {
    return (
      <div className="block mx-auto mt-50 w-50">
        <Spinner /> <br /> Sedang memuat data
      </div>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold m-10">
        Produk Kategori {category.name}
      </h1>
      <FilterComp updateSearchValue={updateSearchValue} sortProduct={sortProducts}/>
      <CardList data={products} type="product" />
      <PaginationComp currentPage={currentPage} onPageChange={onPageChange} totalPage={10}></PaginationComp>
    </>
  );
}
