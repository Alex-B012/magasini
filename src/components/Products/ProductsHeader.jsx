function ProductsHeader({ desc }) {
  return (
    <div className="product-header text-center mb-10 max-w-[600px] mx-auto">
      <p
        data-aos="fade-up"
        className="product-header__slogan text-lg text-primary "
      >
        Top Selling Products for you
      </p>
      <h1
        data-aos="fade-up"
        className="product-header__title text-3xl font-bold"
      >
        Products
      </h1>
      <p
        data-aos="fade-up"
        className="product-header__text text-sm text-gray-400"
      >
        {desc}
      </p>
    </div>
  );
}

export default ProductsHeader;
