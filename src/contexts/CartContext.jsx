import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [modalPayment, setModalPayment] = useState(false);

  const navigate = useNavigate();

  function updateCart(item, qty) {
    let product = cart.find((data) => data.id == item.id);
    if (product) {
      setCart((prev) => {
        return prev.map((data) => {
          if (data.id == item.id) {
            return { ...data, qty: data.qty + 1 };
          }
        });
      });
    } else {
      let newProduct = {
        id: item.id,
        title: item.title,
        image: item.images[0],
        price: item.price,
        qty: qty,
      };
      setCart([...cart, newProduct]);
    }
    console.log(cart);
  }

  function updateQtyProduct(id, type) {
    setCart((prev) => {
      return prev.map((item) => {
        if (item.id == id) {
          if (type == "+") {
            return { ...item, qty: item.qty + 1 };
          } else {
            if (item.qty > 1) {
              return { ...item, qty: item.qty - 1 };
            }
          }
        }
        return item;
      });
    });
  }

  function deleteProduct(id) {
    setCart((prev) => {
      return prev.filter((item) => item.id != id);
    });
  }

  function deleteAll() {
    setCart([]);
  }

  function handlePaying() {
    deleteAll();
    navigate("/");
    handleModalPayment();
  }

  function handleModalPayment() {
    setModalPayment(true);
  }

  function handleCloseModalPayment() {
    setModalPayment(false);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        modalPayment,
        updateCart,
        updateQtyProduct,
        deleteProduct,
        deleteAll,
        handlePaying,
        handleModalPayment,
        handleCloseModalPayment,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}