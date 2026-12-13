
import starImg from "../assets/icons/star.png";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

const MenuCard = (props) => {
  const { addToCart, changeQty, cartItems } = useCart();
  const cartItem = cartItems.find((i) => i.id === props.id);
  const qty = cartItem ? cartItem.qty : 0;
  const { showToast } = useToast();

  const handleButtonClick = () => {
    addToCart(props);
    showToast("Item added to cart", "success");
  };

  return (
    <div className="border-2 rounded-2xl my-4 mx-auto w-full max-w-[280px] sm:max-w-[300px] overflow-hidden">

      {/* FOOD IMAGE */}
      <div className="w-full">
        <img
          src={props.image}
          alt={props.name}
          className="rounded-2xl w-full h-44 sm:h-48 object-cover"
        />
      </div>

      {/* CARD CONTENT */}
      <div className="px-3 py-4 sm:px-3 sm:py-5">

        {/* FOOD NAME */}
        <h1 className="font-bold text-xl sm:text-2xl truncate">
          {props.name}
        </h1>

        {/* DESCRIPTION */}
        <p className="text-sm sm:text-base truncate">
          {props.description}
        </p>

        {/* RATING */}
        <div className="flex items-center gap-1 mt-2">
          <img
            src={starImg}
            alt="Rating"
            className="h-4 w-4 object-contain"
          />
          <span className="text-sm">{props.rating}</span>
        </div>

        {/* PRICE AND CART BUTTON */}
        <div className="flex justify-between items-center gap-2 mt-3">

          <h1 className="text-[#ff5f2e] font-bold text-xl sm:text-2xl">
            ₹{props.price}
          </h1>

          <div className="w-[125px] sm:w-[140px] flex justify-center shrink-0">

            {qty === 0 ? (
              <button
                onClick={handleButtonClick}
                className="w-full h-9 rounded-lg text-[#ff5f2e] border-2 border-[#ff5f2e] transition-all hover:bg-[#ff5f2e] hover:text-white"
              >
                Add to Cart
              </button>
            ) : (
              <div className="w-full h-9 flex items-center justify-between px-3 border-2 border-[#ff5f2e] rounded-lg">

                <button
                  onClick={() => changeQty(props.id, -1)}
                  className="text-xl font-bold w-6 flex justify-center"
                >
                  -
                </button>

                <span className="font-bold w-6 text-center">
                  {qty}
                </span>

                <button
                  onClick={() => changeQty(props.id, 1)}
                  className="text-xl font-bold w-6 flex justify-center"
                >
                  +
                </button>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
