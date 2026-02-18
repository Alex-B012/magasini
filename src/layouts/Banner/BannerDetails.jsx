import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";

function BannerDetails() {
  return (
    <div className="flex flex-col gap-4">
      <div data-aos="fade-up" className="flex items-center gap-4">
        <GrSecure className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-violet-400" />
        <p>Quality Products</p>
      </div>
      <div data-aos="fade-up" className="flex items-center gap-4">
        <IoFastFood className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-orange-100 dark:bg-orange-400" />
        <p>Fast Delivery</p>
      </div>
      <div data-aos="fade-up" className="flex items-center gap-4">
        <GiFoodTruck className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-green-100 dark:bg-green-400" />
        <p>Easy Payment method</p>
      </div>
      <div data-aos="fade-up" className="flex items-center gap-4">
        <GiFoodTruck className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-yellow-100 dark:bg-yellow-400" />
        <p>Get Offers</p>
      </div>
    </div>
  );
}

export default BannerDetails;
