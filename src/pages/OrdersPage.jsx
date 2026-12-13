
import { useEffect, useState } from "react";
import { getOrders } from "../utils/orderStorage";
import { useCart } from "../context/CartContext";

function OrderPage() {
  const [orders, setOrders] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  const getStatusStyle = (status) => {
    if (status === "Preparing") return "bg-orange-100 text-orange-600";
    if (status === "Delivered") return "bg-gray-200 text-gray-600";
    return "bg-gray-100 text-gray-500";
  };

  const handleReorder = (items) => {
    items.forEach((item) => addToCart(item));
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6] px-3 py-6 sm:px-5 sm:py-8 lg:px-6 lg:py-10 font-sans">

      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Order History
          </h1>

          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Review your past orders and reorder your favorites.
          </p>
        </div>

        {/* Order Filters */}
        <div className="flex flex-wrap justify-start sm:justify-end gap-2 sm:gap-3 mb-5 sm:mb-6 text-xs sm:text-sm">

          <button className="px-3 sm:px-4 py-2 rounded-full border bg-white shadow-sm hover:bg-gray-50 transition">
            All Orders
          </button>

          <button className="px-3 sm:px-4 py-2 rounded-full border bg-white shadow-sm hover:bg-gray-50 transition">
            Last 30 Days
          </button>

        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">

          {orders.length === 0 ? (
            <div className="text-gray-400 text-center py-16 sm:py-20 col-span-full bg-white rounded-2xl">
              <p className="text-base sm:text-lg font-medium">
                No orders yet
              </p>

              <p className="text-sm mt-1">
                Your orders will appear here.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="min-w-0 bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border hover:shadow-md transition"
              >

                {/* Order Date and Status */}
                <div className="flex justify-between items-center gap-2 mb-4">

                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs text-gray-400">
                      ORDER DATE
                    </p>

                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                      {order.date}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-full font-medium ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                </div>

                {/* Ordered Items */}
                <div className="bg-gray-100 p-2.5 sm:p-3 rounded-xl flex gap-3 items-center mb-4">

                  {order.items?.[0]?.image && (
                    <img
                      src={order.items[0].image}
                      alt={order.items[0].name || "Ordered food"}
                      loading="lazy"
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover shrink-0"
                    />
                  )}

                  <div className="text-xs sm:text-sm text-gray-700 min-w-0">

                    <p className="font-medium line-clamp-1">
                      {order.items?.[0]?.qty}× {order.items?.[0]?.name}
                    </p>

                    {order.items?.slice(1).map((item, i) => (
                      <p
                        key={i}
                        className="text-[11px] sm:text-xs text-gray-500 line-clamp-1 mt-1"
                      >
                        {item.qty}× {item.name}
                      </p>
                    ))}

                  </div>

                </div>

                {/* Total and Actions */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">

                  <div>
                    <p className="text-[10px] sm:text-xs text-gray-400">
                      TOTAL
                    </p>

                    <p className="text-lg sm:text-xl font-bold text-gray-900">
                      ₹{order.total?.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto">

                    <button
                      className="flex-1 sm:flex-none px-3 py-2 text-xs sm:text-sm border rounded-lg hover:bg-gray-100 transition"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => handleReorder(order.items)}
                      className="flex-1 sm:flex-none px-3 py-2 text-xs sm:text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                    >
                      Re-order
                    </button>

                  </div>

                </div>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default OrderPage;
