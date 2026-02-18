import { FaStar } from "react-icons/fa6";

function ProductsCard({ item }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={item.aosDelay}
      key={item.id}
      className="product-card space-y-3"
    >
      <img
        src={item.img}
        alt=""
        className="product-card__img h-[220px] w-[150px] object-cover rounded-md"
      />
      <div>
        <h3 className="product-card__title font-semibold">{item.title}</h3>
        <p className="product-card__text text-sm text-gray-600">{item.color}</p>
        <div className="product-card__rating-container flex items-center gap-1">
          <FaStar className="product-card__star text-yellow-400" />
          <span className="product-card__rating">{item.rating}</span>
        </div>
      </div>
    </div>
  );
}

export default ProductsCard;
