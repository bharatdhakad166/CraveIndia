
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth } from "../firebase/auth";
import cartIcon from "../assets/icons/cart.png";

function Navbar() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        await user.reload();

        setUser(user);
        setIsAuthenticated(user.emailVerified);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navLinkClass =
    "text-lg px-3 py-2 transition duration-200 hover:text-[#ea580c] hover:border-b-2 hover:border-[#ea580c]";

  return (
    <nav className="bg-white border-b-2 sticky top-0 z-50">
      <div className="flex justify-between items-center py-3 px-5 md:px-8">

        {/* LOGO */}
        <div className="text-2xl md:text-3xl font-bold text-[#ea580c]">
          <Link to="/" onClick={closeMenu}>
            CraveIndia
          </Link>
        </div>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-12 mt-1 text-sm font-medium">
          <Link to="/" className={navLinkClass}>
            Home
          </Link>

          <Link to="/MenuPage" className={navLinkClass}>
            Menu
          </Link>

          <Link to="/OrdersPage" className={navLinkClass}>
            Orders
          </Link>

          {!isAuthenticated && (
            <Link to="/LoginPage" className={navLinkClass}>
              Login
            </Link>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4 md:gap-6">

          {/* CART */}
          <Link to="/CartPage" onClick={closeMenu}>
            <img
              src={cartIcon}
              alt="Cart"
              className="h-6 w-6 object-contain"
            />
          </Link>

          {/* PROFILE */}
          {isAuthenticated && (
            <Link
              to="/ProfilePage"
              onClick={closeMenu}
              className="hidden sm:flex items-center gap-2"
            >
              <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs">
                {user?.displayName?.charAt(0).toUpperCase() || "U"}
              </span>

              <span className="text-base md:text-lg font-medium">
                {user?.displayName || "User"}
              </span>
            </Link>
          )}

          {/* HAMBURGER BUTTON */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9 cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`w-6 h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />

            <span
              className={`w-6 h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />

            <span
              className={`w-6 h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE / TABLET MENU */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "max-h-96 opacity-100 border-t border-gray-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-3 bg-white">

          <Link to="/" onClick={closeMenu} className={navLinkClass}>
            Home
          </Link>

          <Link to="/MenuPage" onClick={closeMenu} className={navLinkClass}>
            Menu
          </Link>

          <Link to="/OrdersPage" onClick={closeMenu} className={navLinkClass}>
            Orders
          </Link>

          {!isAuthenticated && (
            <Link to="/LoginPage" onClick={closeMenu} className={navLinkClass}>
              Login
            </Link>
          )}

          {isAuthenticated && (
            <Link
              to="/ProfilePage"
              onClick={closeMenu}
              className={`${navLinkClass} flex items-center gap-2`}
            >
              <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs">
                {user?.displayName?.charAt(0).toUpperCase() || "U"}
              </span>
              {user?.displayName || "User"}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
