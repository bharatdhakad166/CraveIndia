
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import menuItems from "../data/menuData";
import { useCart } from "../context/CartContext";

function MenuPage() {
  const { addToCart, changeQty, cartItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get("category") || "all";

  useEffect(() => {
    setCurrentPage(1);
  }, [category]);

  const filteredItems =
    category === "all"
      ? menuItems
      : menuItems.filter((item) => item.type === category);

  const categories = ["all", ...new Set(menuItems.map((i) => i.type))];

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="min-h-screen w-full bg-[#fafafa] px-3 py-5 sm:px-5 sm:py-6 lg:px-6 font-['Plus_Jakarta_Sans']">

      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8">

        {/* Categories Sidebar */}
        <aside className="w-full lg:w-52 lg:shrink-0 lg:sticky lg:top-20 lg:h-[80vh] lg:overflow-y-auto no-scrollbar">

          <h2 className="text-lg sm:text-xl font-semibold mb-3 lg:mb-4">
            Categories
          </h2>

          {/* Horizontal categories on mobile/tablet */}
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 no-scrollbar">

            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => navigate(`/MenuPage?category=${encodeURIComponent(cat)}`)}
                className={`shrink-0 text-sm sm:text-base text-left px-4 py-2.5 rounded-xl whitespace-nowrap transition-all duration-200 ${
                  category === cat
                    ? "bg-[#ea580c] text-white shadow-md lg:scale-[1.03]"
                    : "text-gray-700 hover:bg-orange-100 lg:hover:translate-x-1"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}

          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">

          {/* Heading */}
          <div className="mb-5 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold capitalize">
              {category === "all" ? "All Items" : category}
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Explore our delicious food collection
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">

            {paginatedItems.map((item) => {
              const cartItem = cartItems.find((i) => i.id === item.id);
              const qty = cartItem ? cartItem.qty : 0;

              return (
                <div
                  key={item.id}
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="min-w-0 bg-white rounded-xl sm:rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer"
                >

                  {/* Product Image */}
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-32 sm:h-40 md:h-44 w-full object-cover hover:scale-110 transition duration-300"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="p-2.5 sm:p-4">

                    <h3 className="text-sm sm:text-lg font-semibold line-clamp-1">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-xs sm:text-sm mt-1 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Price and Rating */}
                    <div className="flex flex-wrap justify-between items-center gap-1 mt-2 sm:mt-3">

                      <span className="font-bold text-sm sm:text-base text-[#ea580c]">
                        ₹{item.price}
                      </span>

                      <span className="text-xs sm:text-sm text-yellow-500">
                        ⭐ {item.rating}
                      </span>

                    </div>

                    {/* Add to Cart */}
                    <div className="mt-3 sm:mt-4 w-full">

                      {qty === 0 ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(item);
                          }}
                          className="w-full h-9 sm:h-10 text-sm sm:text-base rounded-lg text-[#ff5f2e] border-2 border-[#ff5f2e] transition-all hover:bg-[#ff5f2e] hover:text-white"
                        >
                          Add
                        </button>
                      ) : (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="w-full h-9 sm:h-10 flex items-center justify-between px-2 sm:px-3 border-2 border-[#ff5f2e] rounded-lg bg-orange-50"
                        >
                          <button
                            onClick={() => changeQty(item.id, -1)}
                            className="text-lg sm:text-xl font-bold"
                          >
                            −
                          </button>

                          <span className="font-bold text-sm sm:text-base">
                            {qty}
                          </span>

                          <button
                            onClick={() => changeQty(item.id, 1)}
                            className="text-lg sm:text-xl font-bold"
                          >
                            +
                          </button>
                        </div>
                      )}

                    </div>

                  </div>
                </div>
              );
            })}

          </div>

          {/* Pagination */}
          {totalPages > 0 && (
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mt-8 sm:mt-10">

              <button
                onClick={() => setCurrentPage((p) => p - 1)}
                disabled={currentPage === 1}
                className="px-3 sm:px-4 py-2 text-sm sm:text-base border border-[#ea580c] text-[#ea580c] rounded-lg hover:bg-[#ea580c] hover:text-white transition disabled:opacity-30"
              >
                Prev
              </button>

              <span className="font-semibold text-sm sm:text-base">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage((p) => p + 1)}
                disabled={currentPage === totalPages}
                className="px-3 sm:px-4 py-2 text-sm sm:text-base border border-[#ea580c] text-[#ea580c] rounded-lg hover:bg-[#ea580c] hover:text-white transition disabled:opacity-30"
              >
                Next
              </button>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default MenuPage;
