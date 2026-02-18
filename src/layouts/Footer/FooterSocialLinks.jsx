import PropTypes from "prop-types";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

function FooterSocialLinks({ data }) {
  return (
    <div className="footer-social-links">
      <div className="footer-social-links__socials flex items-center gap-3 mt-6">
        <a className="footer-social-links__link" href={data.socialmedia.insta}>
          <FaInstagram className="footer-social-links__icon text-3xl" />
        </a>
        <a
          className="footer-social-links__link"
          href={data.socialmedia.facebook}
        >
          <FaFacebook className="footer-social-links__icon text-3xl" />
        </a>
        <a
          className="footer-social-links__link"
          href={data.socialmedia.linkedin}
        >
          <FaLinkedin className="footer-social-links__icon text-3xl" />
        </a>
      </div>
      <div className="footer-social-links__contacts mt-6">
        <div className="footer-social-links__contact flex items-center gap-3">
          <FaLocationArrow className="footer-social-links__icon" />
          <p className="footer-social-links__address">{data.address}</p>
        </div>
        <div className="footer-social-links__contact flex items-center gap-3 mt-3">
          <FaMobileAlt className="footer-social-links__icon" />
          <p className="footer-social-links__phone">{data.phone}</p>
        </div>
      </div>
    </div>
  );
}

FooterSocialLinks.propTypes = {
  data: PropTypes.shape({
    address: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    socialmedia: PropTypes.shape({
      insta: PropTypes.string.isRequired,
      facebook: PropTypes.string.isRequired,
      linkedin: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

export default FooterSocialLinks;
