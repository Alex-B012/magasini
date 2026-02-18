import PropTypes from "prop-types";

function BannerImage({ img }) {
  return (
    <div data-aos="banner-image zoom-in">
      <img
        src={img}
        alt=""
        className="banner-image__img max-w-[400px] h-[350px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover"
      />
    </div>
  );
}

BannerImage.propTypes = {
  img: PropTypes.string.isRequired,
};

export default BannerImage;
