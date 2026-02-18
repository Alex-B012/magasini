import { productsData } from "../../data/data";
import ProductCardBtn from "./ProductCardBtn";
import ProductsCard from "./ProductsCard";
import ProductsHeader from "./ProductsHeader";

const Products = () => {
  return (
    <div className="products mt-14 mb-12">
      <div className="products__container container">
        <ProductsHeader desc={productsData.women.desc} />
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
            {productsData.women.clothes.map((data) => (
              <ProductsCard item={data} key={data.id} />
            ))}
          </div>
          <ProductCardBtn />
        </div>
      </div>
    </div>
  );
};

export default Products;
