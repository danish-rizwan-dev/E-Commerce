import { createContext, useState } from "react";
import { Cart } from "../cart/cart.jsx";
import { Homepage } from "../pages/homepage.jsx";
import { products } from "../../products.js";
import { Navbar } from "../navbar/navbar.jsx";
import { ProductCard } from "../cards/productCard.jsx";

export const ProductContext = createContext({
  productList: [],
  cartList: [],
  showPage: undefined,
});

export function ProductContextProvider({ children }) {
  const [BigBazaar, setBigBazaar] = useState({
    productList: products,
    cartList: [],
    showPage: undefined,
  });

  const handleCartUpdate = (item, itemQuantity) => {
    const existingProduct = BigBazaar.cartList.find(
      (product) => product.productId === item.id
    );
    if (existingProduct) {
      setBigBazaar((prev) => {
        const updatedCart = prev.cartList.map((product) => {
          if (product.productId === item.id) {
            const newQuantity = product.productQuantity + itemQuantity
            if (newQuantity > 0) {
              return {
                ...item,
                productId: item.id,
                productQuantity: newQuantity,
              };
            } else {
              return null
            }
          }
          return product;
        }).filter(Boolean);
        return {
          ...prev,
          cartList: updatedCart,
        };
      });
    } else {
      setBigBazaar((prev) => ({
        ...prev,
        cartList: [
          ...prev.cartList,
          {
            ...item,
            productId: item.id,
            productQuantity: itemQuantity,
          },
        ],
      }));
    }
  };

  const handleShowPage = (value) => {
    setBigBazaar((prevState) => ({
      ...prevState,
      showPage: value,
    }));
  };

  let content = (<Homepage></Homepage>);

  switch (BigBazaar.showPage) {
    case "offers": content = (
      <div className="flex flex-wrap">
        {BigBazaar.productList.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onCartUpdate={handleCartUpdate}
            cartQuantity={
              BigBazaar.cartList.find(item => item.productId === product.id)?.productQuantity || 0
            }
          />
        ))}
      </div>
    );
      break;
    case "cart": content = <Cart onCartUpdate={handleCartUpdate} cartProducts={BigBazaar.cartList} onBack={handleShowPage} />;
      break;

    case "homepage" : content = (<Homepage></Homepage>);
    break;
  }
  return (
    <ProductContext
      value={{
        productList: BigBazaar.productList,
        cartList: BigBazaar.cartList,
        showPage: BigBazaar.showPage,
      }}
    >
      <Navbar cartCount={BigBazaar.cartList.reduce((totalCount,item) => {
        return totalCount + item.productQuantity;
      },0)}
        onCartClick={handleShowPage} onBack={handleShowPage} />
      {children}
      {content}
    </ProductContext>
  );
}
