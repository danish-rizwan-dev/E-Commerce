export function ProductCard({ product, onCartUpdate, cartQuantity }) {
  const handleAddToCart = () => {
    onCartUpdate(product, 1);
  };

  const handleIncrement = () => {
    onCartUpdate(product, 1);
  };

  const handleDecrement = () => {
    onCartUpdate(product, -1);
  };

  return (
    <div className="max-w-xs m-4 p-4 w-1/4 rounded shadow-2xl bg-white">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-60  object-cover transition-transform duration-300 hover:scale-105"
      />
      <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
      <p className="text-gray-800 font-bold mb-4">${product.price}</p>
      {cartQuantity === 0 ? (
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
          <span className="text-lg font-medium">{cartQuantity}</span>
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
