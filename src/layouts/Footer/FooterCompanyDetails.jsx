import PropTypes from "prop-types";

function FooterCompanyDetails({ data }) {
  return (
    <div className="footer-company-details py-8 px-4">
      <h1 className="footer-company-details__ sm:text-3xl text-xl font-bold sm:text-left text-justify mb-3 flex items-center gap-3">
        <img
          src={data.logo}
          alt=""
          className="footer-company-details__ max-w-[50px]"
        />
        {data.name}
      </h1>
      <p className="footer-company-details__text">{data.footer_promo}</p>
    </div>
  );
}

FooterCompanyDetails.propTypes = {
  data: PropTypes.shape({
    logo: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    footer_promo: PropTypes.string.isRequired,
  }).isRequired,
};

export default FooterCompanyDetails;
