import PropTypes from "prop-types";
import Promo from "../../components/Promo/Promo";
import Products from "../../components/Products/Products";
import TopProducts from "../../components/TopProducts/TopProducts";
import Subscribe from "../../components/Subscribe/Subscribe";
import Testimonials from "../../components/Testimonials/Testimonials";
import Banner from "../../layouts/Banner/Banner";

function Home({ handleOrderPopup }) {
  return (
    <div>
      <Promo handleOrderPopup={handleOrderPopup} />
      <Products />
      <TopProducts handleOrderPopup={handleOrderPopup} />
      <Banner />
      <Subscribe />
      <Testimonials />
    </div>
  );
}

Home.propTypes = {
  handleOrderPopup: PropTypes.func.isRequired,
};

export default Home;
