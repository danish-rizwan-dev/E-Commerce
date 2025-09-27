import { createContext, useState } from "react";
import { Cart } from "../cart/cart.jsx";
import { products } from "../../products.js";
import { Navbar } from "../navbar/navbar.jsx";
import { ProductCard } from "../cards/productCard.jsx";

export const ProductContext = createContext({
  productList: [],
  cartList: [],
  showCart: false,
});

export function ProductContextProvider({ children }) {
  const [BigBazaar, setBigBazaar] = useState({
    productList: products,
    cartList: [],
    showCart: false,
  });

  const handleCartUpdate = (item) => {
    // const existingProduct = BigBazaar.cartList.find((product) => {
    //   product.id === item.id
    // })
    // if (!existingProduct) {
    //   setBigBazaar((prev) => {
    //     return {
    //       ...prev,
    //       cartList: [...prev.cartList, item]
    //     }
    //   })
    // } else {
    //   setBigBazaar((prev) => {
    //     return {
    //     ...prev , 
    //     cartList : []
    //     }
    //   })
    // }

    setBigBazaar((prev) => {
      return {
        ...prev,
        cartList: [...prev.cartList, item]
      }
    })
  }
  console.log(BigBazaar.cartList);

  const handleOnCartBtnClick = () => {
    setBigBazaar((prevState) => ({
      ...prevState,
      showCart: true,
    }));
  };

  const handleBackToHomePage = () => {
    setBigBazaar((prevState) => ({
      ...prevState,
      showCart: false,
    }));
  };

  let content;
  if (BigBazaar.showCart) {
    content = <Cart cartProducts={BigBazaar.cartList} onBack={handleBackToHomePage} />;
  } else {
    content = (
      <div className="flex flex-wrap">
        {BigBazaar.productList.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onCartUpdate={handleCartUpdate}
          />
        ))}
      </div>
    );
  }
  return (
    <ProductContext
      value={{
        productList: BigBazaar.productList,
        cartList: BigBazaar.cartList,
        cartCount: BigBazaar.cartCount,
        showCart: BigBazaar.showCart,
      }}
    >
      <Navbar cartCount={BigBazaar.cartList.length} onCartClick={handleOnCartBtnClick} onBack={handleBackToHomePage} />
      {children}
      {content}
    </ProductContext>
  );
}
