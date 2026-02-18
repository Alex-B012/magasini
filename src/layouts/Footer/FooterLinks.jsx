import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function FooterLinks({ data, title }) {
  return (
    <div className="footer-links">
      <div className="footer-links__wrapper py-8 px-4">
        <h1 className="footer-links__title sm:text-xl text-xl font-bold sm:text-left text-justify mb-3">
          {title}
        </h1>
        <ul className="footer-links__list flex flex-col gap-3">
          {data.map((link) => (
            <li
              className="footer-links__item cursor-pointer hover:text-primary hover:translate-x-1 duration-300 text-gray-200"
              key={link.id}
            >
              <Link to={link.link} className="footer-links__link ">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

FooterLinks.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
    }),
  ).isRequired,
  title: PropTypes.string.isRequired,
};

export default FooterLinks;
