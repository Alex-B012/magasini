import { useState } from "react";
import { banners } from "../../data/image_data";

const BannerImg = {
  backgroundImage: `url(${banners.subscribe_banner})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  height: "100%",
  width: "100%",
};

const Subscribe = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Email was sent:", email);
    alert(`Thank you! ${email} has been subscribed.`);
    setEmail("");
  };

  return (
    <div
      data-aos="zoom-in"
      className="subscribe mb-20 bg-gray-100 dark:bg-gray-800 text-white "
      style={BannerImg}
    >
      <div className="subscribe__container container backdrop-blur-sm py-10">
        <div className="subscribe__wrapper space-y-6 max-w-xl mx-auto">
          <h1 className="subscribe__title text-2xl !text-center sm:text-left sm:text-4xl font-semibold">
            Get Notified About New Products
          </h1>
          <form
            onSubmit={handleSubscribe}
            className="subscribe__input-container flex items-center"
          >
            <input
              data-aos="fade-up"
              type="email"
              required
              name="email"
              id="subscribe-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="subscribe__input w-full p-3 text-black font-medium rounded-md focus:outline-none"
            />
            <button
              type="submit"
              className="subscribe__btn ml-2 bg-primary hover:bg-primary/70 rounded-md px-6 py-3 text-black font-bold transition-colors text-white"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
