export function Cart({ onBack, cartProducts, onCartUpdate }) {
  const totalPrice = cartProducts.reduce((totalSum, product) => {
    const totalQuantityPrice = product.price * product.productQuantity;
    return totalSum + totalQuantityPrice;
  }, 0);

  const gst = (totalPrice * 18) / 100;
  const shipping = 50;
  return (
    <>
      <div className="bg-gray-100 h-screen py-8 mx-15">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-semibold mb-4">Shopping Cart</h1>
           {cartProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg mb-4">Your cart is empty.</p>
            <button
              onClick={()=>{
                onBack("offers")
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Go To shop
            </button>
          </div>
        ) : (
          <div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="md:w-3/4">
              <div className="bg-white rounded-lg shadow-md p-6 mb-4">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left font-semibold">Product</th>
                      <th className="text-left font-semibold">Price</th>
                      <th className="text-left font-semibold">Quantity</th>
                      <th className="text-left font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartProducts.map((product) => (
                      <tr key={product.id}>
                        <td className="py-4">
                          <div className="flex items-center">
                            <img
                              className="h-16 w-16 mr-4"
                              src={product.image}
                              alt={product.name}
                            />
                            <span className="font-semibold">
                              {product.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-4">${product.price}</td>
                        <td className="py-4">
                          <div className="flex items-center">
                            <button
                              onClick={() => {
                                onCartUpdate(product, -1);
                              }}
                              className="border rounded-md py-2 px-4 mr-2"
                            >
                              -
                            </button>
                            <span className="text-center w-8">
                              {product.productQuantity}
                            </span>
                            <button
                              onClick={() => {
                                onCartUpdate(product, 1);
                              }}
                              className="border rounded-md py-2 px-4 ml-2"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-4">
                          ${product.price * product.productQuantity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="md:w-1/4">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-semibold mb-4">Summary</h2>
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Taxes(18%)</span>
                  <span>${gst}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Shipping</span>
                  <span>${shipping}</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">Total</span>
                  <span className="font-semibold">${totalPrice + gst + shipping}</span>
                </div>
                <button className="bg-blue-500 text-white py-2 px-4 rounded-lg mt-4 w-full">
                  Checkout
                </button>
              </div>
            </div>
          </div>
          <button
            onClick={onBack}
            type="button"
            className="rounded-md bg-blue-900 px-3 py-2 text-sm font-medium text-white mb-6"
          >
            Go To Homepage
          </button>
          </div>
        )}
        </div>
      </div>
    </>
  );
}
