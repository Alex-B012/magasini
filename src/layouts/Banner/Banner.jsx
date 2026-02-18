import { productsData } from "../../data/data";
import BannerImage from "./BannerImage";
import BannerDetails from "./BannerDetails";

const Banner = () => {
  return (
    <div className="banner min-h-[550px] flex justify-center items-center py-12 sm:py-0">
      <div className="banner__container container">
        <div className="banner__wrapper grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <BannerImage img={productsData.women.clothes[2].img} />

          <div className="flex flex-col justify-center gap-6 sm:pt-0">
            <h1 data-aos="fade-up" className="text-3xl sm:text-4xl font-bold">
              Winter Sale upto 50% Off
            </h1>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-500 tracking-wide leading-5"
            >
              The wait is over. Get up to 50% off sitewide on all winter wear.
              Refresh your look for the new year without breaking the bank. Your
              perfect winter outfit is just a click away!
            </p>
            <BannerDetails />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
