import PropTypes from "prop-types";

function PromoBtn({ func }) {
  return (
    <div
      className="promo-btn__container"
      data-aos="fade-up"
      data-aos-duration="500"
      data-aos-delay="300"
    >
      <button
        onClick={func}
        className="promo-btn__btn bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full mx-1"
      >
        Order Now
      </button>
    </div>
  );
}

PromoBtn.propTypes = {
  func: PropTypes.func.isRequired,
};

export default PromoBtn;
