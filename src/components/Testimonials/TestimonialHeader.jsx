import PropTypes from "prop-types";

function TestimonialHeader({ slogan, desc }) {
  return (
    <div className="testimonials__header text-center mb-10 max-w-[600px] mx-auto">
      <p
        data-aos="fade-up"
        className="testimonials__slogan text-primary text-lg"
      >
        {slogan}
      </p>
      <h1 data-aos="fade-up" className="testimonials__title text-3xl font-bold">
        Testimonials
      </h1>
      <p
        data-aos="fade-up"
        className="testimonials__text text-xs text-gray-400"
      >
        {desc}
      </p>
    </div>
  );
}

TestimonialHeader.propTypes = {
  slogan: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
};

export default TestimonialHeader;
