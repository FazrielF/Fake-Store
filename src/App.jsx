import NavbarComp from "./components/NavbarComp";
import BannerComp from "./components/BannerComp";
import CardList from "./components/CardList";
import { useEffect, useState } from "react";
import { Button } from "flowbite-react";
import { Link } from "react-router-dom";
import { Spinner } from "flowbite-react";
import ModalPaymentComp from "./components/ModalPaymentComp";
import { useContext } from "react";
import { CartContext } from "./contexts/CartContext";

export default function App() {
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { modalPayment, handleCloseModalPayment } = useContext(CartContext);

  async function getDataCategories() {
    const url = "https://api.escuelajs.co/api/v1/categories";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // isi state categoryProducts dengan data dari API (result)
      setCategoryProducts(result.slice(0, 4));
      a;
    } catch (error) {
      console.error(error.message);
    }
  }

  // kenapa get datanya menggunakan a
  async function getDataProducts() {
    const url = "https://api.escuelajs.co/api/v1/products";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // isi state Products dengan data dari API (result)
      setProducts(result.slice(0, 4));
      // mengganti loading state jadi false untuk menghilangkan spinner
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  // memanggil/menjalankan getData API pas baru dibuka halamannya
  useEffect(() => {
    getDataCategories();
    getDataProducts();
  }, []);

  // jika loading true, return pake yang ini
  if (loading == true) {
    return (
      <div className="block mx-auto mt-50 w-50">
        <Spinner color="info" aria-label="Pink spinner example" /> Sedang memuat
        data...
      </div>
    );
  }

  return (
    <>
      <div className="mx-15 my-5">
        <BannerComp />
        <CardList data={categoryProducts} type={"category"} />
        <CardList data={products} type={"product"}>
          <div className="flex justify-between mt-15">
            <h1 className="text-2xl font-bold">Daftar Product Populer</h1>
            <Link to="/products">
              <Button className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white hover:bg-gradient-to-br focus:ring-cyan-300 dark:focus:ring-cyan-800">
                Selengkapnya
              </Button>
            </Link>
          </div>
        </CardList>
        <ModalPaymentComp
          open={modalPayment}
          handleCloseModalPayment={handleCloseModalPayment}
        />
      </div>
    </>
  );
}
