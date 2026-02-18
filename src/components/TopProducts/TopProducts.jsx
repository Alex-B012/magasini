import PropTypes from "prop-types";
import { productsData } from "../../data/data";
import TopProductsHeader from "./TopProductsHeader";
import TopProductsCard from "./TopProductsCard";

const TopProducts = ({ handleOrderPopup }) => {
  return (
    <div className="top-products">
      <div className="top-products__container container">
        <TopProductsHeader />

        <div className="top-products__list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
          {productsData.top_products.map((data) => (
            <TopProductsCard
              data={data}
              key={data.id}
              func={handleOrderPopup}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

TopProducts.propTypes = {
  handleOrderPopup: PropTypes.func.isRequired,
};

export default TopProducts;
