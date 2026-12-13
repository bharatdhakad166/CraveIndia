
import TrendingItems from "../components/TrendingItems.jsx";
import category from "../data/category.js";
import trendingItems from "../data/trendingItems.js";
import { Link, useNavigate } from "react-router-dom";
import herobg from "../assets/Images/hero-bg.png";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="font-['Plus_Jakarta_Sans'] bg-[#fafafa] overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative w-full flex items-center">

        <img
          src={herobg}
          alt="Delicious food"
          className="w-full h-[420px] sm:h-[480px] md:h-[520px] lg:h-auto lg:aspect-[16/7] object-cover"
        />

        {/* HERO CONTENT */}
        <div className="absolute left-5 sm:left-8 md:left-12 lg:left-14 right-5 sm:right-auto max-w-xl">

          <p className="text-[#ff5f2e] bg-[#ffefea] inline-block py-1 px-3 rounded-full border border-[#ffd2c4] text-[10px] sm:text-xs tracking-widest">
            Premium Culinary Experience
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 sm:mt-4 leading-tight">
            Effortless luxury,
            <br />
            delivered fast.
          </h1>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600 max-w-md leading-relaxed">
            Discover curated menus from top urban chefs.
            High-end dining meets modern speed.
          </p>

          <Link to="/MenuPage">
            <button className="mt-5 sm:mt-6 bg-[#ff5f2e] text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base hover:bg-[#e14e26] transition">
              Order Now
            </button>
          </Link>

        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="mt-10 sm:mt-12">

        <h1 className="text-2xl sm:text-3xl font-semibold px-4 sm:px-6">
          Browse By Category
        </h1>

        <div className="flex gap-3 sm:gap-4 mt-5 sm:mt-6 pl-4 sm:pl-5 pr-4 overflow-x-auto no-scrollbar pb-3">

          {category.map((item, idx) => (
            <div
              key={idx}
              onClick={() =>
                navigate(
                  `/MenuPage?category=${encodeURIComponent(item.name.toLowerCase())}`
                )
              }
              className="min-w-[100px] sm:min-w-[110px] cursor-pointer bg-white border border-gray-100 px-3 sm:px-4 py-3 rounded-2xl flex flex-col items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#ff5f2e] transition-all duration-200 mt-2"
            >

              <img
                src={item.categoryImgs}
                alt={item.name}
                className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
              />

              <p className="mt-2 text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">
                {item.name}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* TRENDING ITEMS SECTION */}
      <section className="mt-8 sm:mt-10 mb-10">

        {/* SECTION HEADING */}
        <div className="flex justify-between items-center px-4 sm:px-6">

          <h1 className="text-2xl sm:text-3xl font-semibold">
            Trending Items
          </h1>

          <Link
            to="/MenuPage"
            className="text-[#ff5f2e] text-sm sm:text-base font-medium hover:border-b-2 border-[#ff5f2e] px-2 whitespace-nowrap"
          >
            View All
          </Link>

        </div>

        {/* TRENDING PRODUCT CARDS */}
        <div className="flex gap-4 sm:gap-6 px-4 sm:px-6 overflow-x-auto no-scrollbar pb-6 pt-5 sm:pt-8">

          {trendingItems.map((items) => (
            <div
              className="min-w-[240px] sm:min-w-[260px] max-w-[280px] shrink-0"
              key={items.id}
            >
              <TrendingItems {...items} />
            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default HomePage;
