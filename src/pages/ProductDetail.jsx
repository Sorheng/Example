import { useEffect, useState } from "react";
import { TbMathGreater } from "react-icons/tb";
import { Link, useParams } from "react-router";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState({});

  useEffect(() => {
    async function dataFetch() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.log(err.message);
      }
    }

    dataFetch();
  }, [id]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 border-b pb-3 mb-10">
        <Link to="/" className="hover:text-orange-500">
          Home
        </Link>

        <TbMathGreater size={14} />

        <Link to="/product" className="hover:text-orange-500">
          Product
        </Link>

        <TbMathGreater size={14} />

        <span className="text-black truncate">
          {product.title}
        </span>
      </div>

      {/* Product */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14">

        {/* Image */}
        <div className="flex justify-center items-center bg-white rounded-xl shadow-lg p-8">
          <img
            src={product.image}
            alt={product.title}
            className="w-96 h-[500px] object-contain hover:scale-105 duration-300"
          />
        </div>

        {/* Product Info */}
        <div>

          <h3 className="uppercase text-gray-500 tracking-widest mb-3">
            {product.category}
          </h3>

          <h1 className="text-4xl font-semibold leading-tight mb-5">
            {product.title}
          </h1>

          <p className="text-3xl font-bold text-orange-500 mb-8">
            ${product.price}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-5 mb-8">

            <div className="flex border rounded-md overflow-hidden">

              <button className="w-12 h-12 hover:bg-gray-100">
                -
              </button>

              <div className="w-12 h-12 flex items-center justify-center">
                1
              </div>

              <button className="w-12 h-12 hover:bg-gray-100">
                +
              </button>

            </div>

            <button className="bg-gray-700 hover:bg-black text-white px-8 py-3 rounded-md transition">
              Add to Cart
            </button>

          </div>

          <hr className="mb-8" />

          <p className="text-gray-600 leading-8">
            {product.description}
          </p>

        </div>

      </div>
    </div>
  );
}

export default ProductDetail;