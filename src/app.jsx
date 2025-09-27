import { ItemCard } from "./components/cards/productCard.jsx";
import { Cart } from "./components/cart/cart.jsx";
import { ProductContextProvider } from "./components/store/productContext.js";

export function App() {
  return (
    <>
      <ProductContextProvider>
      </ProductContextProvider>
    </>
  );
}
