import PropTypes from "prop-types";
import PromoBtn from "./PromoBtn";

function TextContentSection({ func, data }) {
  return (
    <div className="text-content-section flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
      <h1
        data-aos="zoom-out"
        data-aos-duration="500"
        data-aos-once="true"
        className="text-content-section__title text-5xl sm:text-6xl lg:text-7xl font-bold"
      >
        {data.title}
      </h1>
      <p
        data-aos="fade-up"
        data-aos-duration="500"
        data-aos-delay="100"
        className="text-content-section__text text-sm"
      >
        {data.description}
      </p>
      <PromoBtn func={func} />
    </div>
  );
}

TextContentSection.propTypes = {
  func: PropTypes.func.isRequired,
  data: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default TextContentSection;
