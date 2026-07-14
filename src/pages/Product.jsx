import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function ProductList() {
    const [products, setProduct] = useState([]);

    useEffect(() => {
        async function dataFetch() {
            try {
                const res = await fetch("https://fakestoreapi.com/products");
                const data = await res.json();
                setProduct(data);
            } catch (err) {
                console.log(err.message);
            }
        }

        dataFetch();
    }, []);

    return (
        <div className="max-w-7xl mx-auto mt-30">
            <div className="text-center">
                <h2 className="text-3xl font-semibold mb-5">
                    Best Sellers
                </h2>

                <p className="text-lg text-gray-500 mb-5">
                    Explore our best seller products
                </p>
            </div>

            <div className="flex justify-around flex-wrap gap-y-6 px-22">
                {products.map((pro) => (
                    <ProductCard
                        id={pro.id}
                        key={pro.id}
                        image={pro.image}
                        title={pro.title}
                        price={pro.price}
                    />
                ))}
            </div>
        </div>
    );
}

export default ProductList;