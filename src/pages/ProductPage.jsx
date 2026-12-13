
import { useParams, useNavigate } from "react-router-dom";
import menuItems from "../data/menuData";
import { useCart } from "../context/CartContext";

function ProductPage() {
  const { addToCart, changeQty, cartItems } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();

  const product = menuItems.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-600">
          Product not found
        </h2>
      </div>
    );
  }

  const recommended = menuItems
    .filter((item) => item.type === product.type && item.id !== product.id)
    .slice(0, 4);

  const cartItem = cartItems.find((i) => i.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 sm:py-8 max-w-6xl mx-auto font-['Plus_Jakarta_Sans']">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-5 sm:mb-6 text-[#ea580c] font-medium text-sm sm:text-base hover:text-orange-700 transition"
      >
        ← Back
      </button>

      {/* Product Details */}
      <div className="flex flex-col md:flex-row gap-5 sm:gap-8 lg:gap-10 items-start">

        {/* Product Image */}
        <div className="w-full md:w-[45%] lg:w-[420px] h-56 sm:h-72 md:h-80 shrink-0 rounded-xl sm:rounded-2xl overflow-hidden shadow border">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Information */}
        <div className="flex-1 w-full">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* Rating */}
          <p className="text-yellow-500 text-sm sm:text-base mt-2">
            ⭐ {product.rating}
          </p>

          {/* Price */}
          <p className="text-2xl sm:text-3xl text-[#ea580c] font-semibold mt-3">
            ₹{product.price}
          </p>

          {/* Description */}
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Add to Cart */}
          <div className="mt-5 sm:mt-6 w-full sm:w-44">

            {qty === 0 ? (
              <button
                onClick={() => addToCart(product)}
                className="w-full h-10 sm:h-11 rounded-lg text-[#ff5f2e] border-2 border-[#ff5f2e] transition-all hover:bg-[#ff5f2e] hover:text-white text-sm sm:text-base font-medium"
              >
                Add to Cart
              </button>
            ) : (
              <div className="w-full h-10 sm:h-11 flex items-center justify-between px-3 border-2 border-[#ff5f2e] rounded-lg bg-orange-50">

                <button
                  onClick={() => changeQty(product.id, -1)}
                  className="text-xl font-bold w-8 flex justify-center"
                >
                  −
                </button>

                <span className="font-bold w-8 text-center">
                  {qty}
                </span>

                <button
                  onClick={() => changeQty(product.id, 1)}
                  className="text-xl font-bold w-8 flex justify-center"
                >
                  +
                </button>

              </div>
            )}

          </div>
        </div>
      </div>

      {/* Recommended Items */}
      {recommended.length > 0 && (
        <div className="mt-10 sm:mt-14">

          <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
            Recommended Items
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">

            {recommended.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}
                className="min-w-0 cursor-pointer bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >

                {/* Recommended Image */}
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-28 sm:h-36 md:h-40 w-full object-cover hover:scale-110 transition duration-300"
                  />
                </div>

                {/* Recommended Information */}
                <div className="p-2 sm:p-3">

                  <h4 className="text-xs sm:text-sm font-medium line-clamp-1">
                    {item.name}
                  </h4>

                  <p className="text-[#ea580c] text-sm sm:text-base font-semibold mt-1">
                    ₹{item.price}
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>
      )}

    </div>
  );
}

export default ProductPage;
