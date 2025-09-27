import { useState } from "react";

export function ProductCard({ product, onCartUpdate , on }) {
  const [quantity, setQuantity] = useState(0);

  const handleAddToCart = () => {
    setQuantity(1);
    onCartUpdate(product,1);
  };

  const handleIncrement = () => {
    setQuantity((q) => {
      const newQuantity = q + 1;
      onCartUpdate( product,newQuantity);
      return newQuantity;
    });
  };

  const handleDecrement = () => {
    setQuantity((q) => {
      const newQuantity = q > 1 ? q - 1 : 0;
      onCartUpdate(product ,newQuantity);
      return newQuantity;
    });
  };

  return (
    <div className="max-w-xs m-4 p-4 rounded shadow-2xl bg-white">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded mb-4"
      />
      <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
      <p className="text-gray-800 font-bold mb-4">${product.price}</p>
      {quantity === 0 ? (
        <button
          onClick={handleAddToCart}
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          Add to Cart
        </button>
      ) : (
        <div className="flex items-center justify-between">
          <button
            onClick={handleDecrement}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            -
          </button>
          <span className="text-lg font-medium">{quantity}</span>
          <button
            onClick={handleIncrement}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}
