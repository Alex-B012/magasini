import { Link } from "react-router-dom";
import { menuData } from "../../data/data";

function ProductCardBtn() {
  const page = menuData.trending.find((item) => item.link === "/bestselling");

  return (
    <div className="product-card__btn-container flex justify-center">
      <Link
        className="product-card__btn text-center mt-10 cursor-pointer bg-primary text-white py-1 px-5 rounded-md"
        to={page.link}
      >
        View All Button
      </Link>
    </div>
  );
}

export default ProductCardBtn;
