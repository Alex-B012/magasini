import { profileData, menuData } from "../../data/data";
import { banners } from "../../data/image_data";

import FooterCompanyDetails from "./FooterCompanyDetails";
import FooterLinks from "./FooterLinks";
import FooterSocialLinks from "./FooterSocialLinks";

const BannerImg = {
  backgroundImage: `url(${banners.footer_banner})`,
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  height: "100%",
  width: "100%",
};

const Footer = () => {
  return (
    <div style={BannerImg} className="footer text-white">
      <div className="footer__container container">
        <div
          data-aos="zoom-in"
          className="footer__wrapper grid md:grid-cols-3 pb-5 pt-5"
        >
          <FooterCompanyDetails data={profileData} />

          <div className="footer__links grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10">
            <FooterLinks data={menuData.menu} title={"Important Links"} />
            <FooterLinks data={menuData.trending} title={"Trending Products"} />
            <FooterSocialLinks data={profileData.contacts} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
