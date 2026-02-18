import PropTypes from "prop-types";
import Slider from "react-slick";
import { promoData } from "../../data/data";
import TextContentSection from "./TextContentSection";
import ImageSection from "./ImageSection";

const Promo = ({ handleOrderPopup }) => {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <div className="promo relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200 ">
      <div className="promo__background h-[700px] w-[700px] bg-primary/40 absolute -top-1/2 right-0 rounded-3xl rotate-45 -z[8]"></div>
      <div className="promo__wrapper container pb-8 sm:pb-0">
        <Slider {...settings}>
          {promoData.map((data, idx) => (
            <div className="promo__item" key={idx}>
              <div className="promo__item-container grid grid-cols-1 sm:grid-cols-2">
                <TextContentSection
                  func={handleOrderPopup}
                  data={{ title: data.title, description: data.description }}
                />
                <ImageSection img={data.img} />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

Promo.propTypes = {
  handleOrderPopup: PropTypes.func.isRequired,
};

export default Promo;
