import Slider from "react-slick";
import { testimonialData } from "../../data/data";
import TestimonialCard from "./TestimonialCard";
import TestimonialHeader from "./TestimonialHeader";

const Testimonials = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="testimonials py-10 mb-10">
      <div className="testimonials__container container">
        <TestimonialHeader
          slogan={testimonialData.slogan}
          desc={testimonialData.description}
        />

        <div data-aos="testimonials__slider-container zoom-in">
          <Slider {...settings}>
            {testimonialData.testimonials.map((data) => (
              <TestimonialCard data={data} key={data.id} />
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
