import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function ErrorBtns({ data }) {
  return (
    <div className="error-btns flex flex-col gap-5 py-10 mb-10 md:flex-row md:gap-8 md:py-0">
      <Link
        className="error-btns__link px-6 py-3 rounded-lg bg-blue-500 text-white hover:bg-blue-700 transition-all"
        to={data.errorBtnHome.url}
      >
        {data.errorBtnHome.name}
      </Link>
    </div>
  );
}

ErrorBtns.propTypes = {
  data: PropTypes.shape({
    errorBtnHome: PropTypes.shape({
      url: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

export default ErrorBtns;
