import CardList from "../components/CardList";
import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const onPageChange = (page) => {
    setCurrentPage(page);
    getProducts("https://api.escuelajs.co/api/v1/products?offset=" + currentPage + "&limit=4");
  };

  function updateSearchValue(value) {
    setSearch(value);
    getProducts("https://api.escuelajs.co/api/v1/products?title=" + search + "&offset="  + "&limit=4");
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

  async function getProducts(url = "https://api.escuelajs.co/api/v1/products?offset=" + currentPage + "&limit=4") {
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
    getProducts();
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
      <h1 className="font-bold text-2xl m-15">Daftar Lengkap Produk</h1>
      <div className="mx-15 my-15">
        <FilterComp updateSearchValue={updateSearchValue} sortProduct={sortProducts}/>
        <CardList data={products} type={"product"} />
        <PaginationComp currentPage={currentPage} onPageChange={onPageChange} totalPage={10}></PaginationComp>
      </div>
    </>
  );
}
