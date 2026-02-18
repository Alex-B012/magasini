import PropTypes from "prop-types";

function ImageSection({ img }) {
  return (
    <div className="image-section order-1 sm:order-2">
      <div
        className="image-section__container relative z-10"
        data-aos="zoom-in"
        data-aos-once="true"
      >
        <img
          src={img}
          alt="Promo image"
          className="image-section__img w-[300px] h-[300px] sm:h-[450px] sm:w-[450px] sm:scale-105 lg:scale-120 object-contain mx-auto"
        />
      </div>
    </div>
  );
}

ImageSection.propTypes = {
  img: PropTypes.string.isRequired,
};

export default ImageSection;
