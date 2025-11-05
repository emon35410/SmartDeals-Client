import React, { use } from 'react';
import { Link } from 'react-router';

const ProductsAll = ({ allProductPromise }) => {
    const Products = use(allProductPromise)
    console.log(Products)
    return (
        <div>
            <div className='md:w-11/12  md:mx-auto grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                {
                    Products.map(product =>
                        <div key={product._id} className="card bg-base-100 w-94 md:96 text-[#001931]">

                            <figure className="p-2 ">
                                <div className='w-full h-64 overflow-hidden rounded-xl'>
                                    <img
                                        src={product.image}
                                        alt="Latestproduct"
                                        className="rounded-xl" />
                                </div>

                            </figure>
                            <div className="card-body ">
                                <h2 className="card-title text-[#4b5156] font-semibold">{product.title}</h2>
                                <h2 className='font-semibold  bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>${product.price_min} - ${product.price_max}</h2>
                                <div className="pb-4 mt-3">
                                    <Link to={`/productdetails/${product._id}`} className="block text-center  w-full hover:cursor-pointer text-[#7B3FE4] border border-[#7B3FE4] rounded-sm py-2  font-semibold hover:bg-[#7B3FE4] hover:text-white transition-colors">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>)
                }
            </div>
            
        </div>
    );
};

export default ProductsAll;