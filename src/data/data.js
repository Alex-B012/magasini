import {
  promo_images,
  logo,
  women_clothes_images,
  top_products_images,
} from "./image_data";

export const profileData = {
  name: "MagasiniRRRR",
  logo: logo,
  contacts: {
    phone: "+1 (123) 456-7890",
    address: "724 Vine St, Cincinnati, OH 45202",
    socialmedia: {
      insta: "https://www.instagram.com",
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
    },
  },
  footer_promo:
    "Where your new style begins. Discover the season's finest selections for the entire family. Celebrate your unique style with our brand-new arrivals",
};

export const menuData = {
  menu: [
    {
      id: 1,
      name: "Home",
      link: "/",
    },
    {
      id: 2,
      name: "Top Rated",
      link: "/toprated",
    },
    {
      id: 3,
      name: "Kids Wear",
      link: "/kidswear",
    },
    {
      id: 4,
      name: "Mens Wear",
      link: "/menswear",
    },
    {
      id: 5,
      name: "Electronics",
      link: "/electronics",
    },
  ],
  trending: [
    {
      id: 1,
      name: "Trending Products",
      link: "/trending",
    },
    {
      id: 2,
      name: "Best Selling",
      link: "/bestselling",
    },
    {
      id: 3,
      name: "Top Rated",
      link: "/toprated",
    },
  ],
  notFound: { id: 1, name: "Not Found", link: "/notfound" },
};

export const promoData = [
  {
    id: 1,
    img: promo_images[0],
    title: "Upto 40% off on all Men's Wear",
    description:
      "Define your style without breaking the bank. From casual staples to sharp suits. Limited time only",
  },
  {
    id: 2,
    img: promo_images[1],
    title: "50% off on all Women's Wear",
    description:
      "Elevate your style with our premium women's collection. Experience luxury fabrics and perfect silhouettes",
  },
  {
    id: 3,
    img: promo_images[2],
    title: "70% off on all Products Sale",
    description:
      "Our biggest clearance event of the year! Grab everything you love. Once they're gone, they're gone – shop the sale now!",
  },
];

export const productsData = {
  women: {
    desc: "Curated by popularity, loved by you. Discover the signature silhouettes and premium fabrics our community can't get enough of",
    clothes: [
      {
        id: 1,
        img: women_clothes_images[0],
        title: "Women Ethnic",
        rating: 5.0,
        color: "white",
        aosDelay: "0",
      },
      {
        id: 2,
        img: women_clothes_images[1],
        title: "Women western",
        rating: 4.5,
        color: "Red",
        aosDelay: "200",
      },
      {
        id: 3,
        img: women_clothes_images[2],
        title: "Goggles",
        rating: 4.7,
        color: "brown",
        aosDelay: "400",
      },
      {
        id: 4,
        img: women_clothes_images[3],
        title: "Printed T-Shirt",
        rating: 4.4,
        color: "Yellow",
        aosDelay: "600",
      },
      {
        id: 5,
        img: women_clothes_images[1],
        title: "Fashin T-Shirt",
        rating: 4.5,
        color: "Pink",
        aosDelay: "800",
      },
    ],
  },
  top_products: [
    {
      id: 1,
      img: top_products_images[0],
      title: "Casual Wear",
      description:
        "Experience ultimate freedom and modern aesthetics with our latest collection of lightweight fabrics, tailored for maximum comfort all day long",
    },
    {
      id: 2,
      img: top_products_images[1],
      title: "Printed shirt",
      description:
        "Stand out from the crowd with modern graphic prints and a tailored silhouette that seamlessly transitions from office casual to weekend fun",
    },
    {
      id: 3,
      img: top_products_images[2],
      title: "Women shirt",
      description:
        "A perfect wardrobe staple designed with a modern silhouette, offering a clean and polished appearance suitable for both work and casual outings",
    },
  ],
};

export const testimonialData = {
  slogan: "What our customers are saying",
  description:
    "Trusted by thousands of shoppers. We let our quality and your experiences speak for themselves",
  testimonials: [
    {
      id: 1,
      name: "James Miller",
      text: "Found the perfect summer outfits for my kids here. The fabric quality is outstanding and delivery was surprisingly fast.",
      img: "https://picsum.photos/101/101",
    },
    {
      id: 2,
      name: "Sarah Jenkins",
      text: "Finally a store that balances style and comfort perfectly. My husband loves the modern fit of the shirts I bought him.",
      img: "https://picsum.photos/102/102",
    },
    {
      id: 3,
      name: "Robert Thompson",
      text: "Great selection of premium clothing at fair prices. The customer support team helped me pick the right size for my coat.",
      img: "https://picsum.photos/104/104",
    },
    {
      id: 5,
      name: "Emily Davis",
      text: "Absolutely love the new women's collection! The colors are vibrant and the stitching is professional. Highly recommend.",
      img: "https://picsum.photos/103/103",
    },
  ],
};
