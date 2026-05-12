import { Card, Button } from "flowbite-react";
import { CartContext } from "../contexts/CartContext";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, handlePaying } = useContext(CartContext);
  const navigate = useNavigate;

  function totalPrice() {
    let total = 0;
    cart.map((item) => {
      total += item.price * item.qty;
    });
    return total;
  }

  function feeApp() {
    let fee = 0.11 * totalPrice();
    return fee;
  }

  function totalBayar() {
    let total = totalPrice() + feeApp();
    return total;
  }

  useEffect(() => {
    if(cart.length == 0) {
      navigate("/cart")
    }
  });

  return (
    <>
      <Card className="w-4xl block mx-auto my-15">
        <div className="mb-4 flex items-center justify-between">
          <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">
            Checkout
          </h5>
        </div>
        <div className="flow-root">
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {cart.map((item, index) => (
              <li className="py-3 sm:py-4" key={index}>
                <div className="flex items-center space-x-4">
                  <div className="shrink-0">
                    <img
                      alt="Neil image"
                      height="50"
                      src={item.image}
                      width="50"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      {item.title}
                    </p>
                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                      <b>x{item.qty}</b>
                    </p>
                  </div>
                  <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                    ${item.price}
                  </div>
                </div>
              </li>
            ))}
            <div className="flow-root">
              <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">
                Detail Pembayaran
              </h5>
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                <div className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Total Harga Produk
                      </p>
                    </div>
                    <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                      ${totalPrice()}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Biaya Aplikasi
                      </p>
                    </div>
                    <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                      ${feeApp()}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Total Harga Bayar
                      </p>
                    </div>
                    <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                      ${totalBayar()}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mt-7">
                  <Button onClick={handlePaying} color="blue">
                    Selesaikan Pembayaran
                  </Button>
                </div>
              </div>
            </div>
          </ul>
        </div>
      </Card>
    </>
  );
}