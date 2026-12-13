
import { useNavigate } from "react-router-dom";

function Category({ img, name }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/MenuPage?category=${encodeURIComponent(name.toLowerCase())}`);
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className="cursor-pointer flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl hover:bg-orange-50 hover:scale-105 transition duration-300 w-full min-w-0"
    >
      <img
        src={img}
        alt={name}
        className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 object-contain"
      />

      <p className="mt-2 font-medium text-sm sm:text-base text-center">
        {name}
      </p>
    </div>
  );
}

export default Category;
