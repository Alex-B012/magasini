import { FaStar } from "react-icons/fa";

function TopProductsCard({ data, func }) {
  return (
    <div
      className="top-products-card rounded-2xl bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px]"
      data-aos="zoom-in"
    >
      <div className="top-products-card__img-container h-[100px]">
        <img
          src={data.img}
          alt=""
          className="top-products-card__img max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
        />
      </div>

      <div className="top-products-card__details p-4 text-center">
        <div className="top-products-card__rating-container w-full flex items-center justify-center gap-1">
          <FaStar className="top-products-card__rating text-yellow-500" />
          <FaStar className="top-products-card__rating text-yellow-500" />
          <FaStar className="top-products-card__rating text-yellow-500" />
          <FaStar className="top-products-card__rating text-yellow-500" />
        </div>

        <h1 className="top-products-card__title text-xl font-bold">
          {data.title}
        </h1>

        <p className="top-products-card__desc text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2">
          {data.description}
        </p>

        <button
          className="top-products-card__btn bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary"
          onClick={func}
        >
          Order Now
        </button>
      </div>
    </div>
  );
}

export default TopProductsCard;
